/**
 * Production server for Hostinger VPS (and other Node.js hosting)
 * Serves the built React app + handles /api/send-email and /api/send-lead-welcome
 */
import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { getBrochureHtml } from './server-brochure-data.js';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

// CORS for API routes
app.use('/api', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS, POST, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Requested-With, Accept');
  if (req.method === 'OPTIONS') return res.status(200).end();
  next();
});

// Brochure PDF map — only programs that have a real PDF file
// Programs that have a PDF brochure — nginx serves these directly at /brochures/<slug>.pdf
const BROCHURE_PDF_MAP = {
  'data-science':   '/brochures/data-science.pdf',
  'data-analytics': '/brochures/data-analytics.pdf',
};

// --- API: Brochure download — redirect to nginx-served PDF (avoids proxy timeout on large files) ---
app.get('/api/download-brochure', (req, res) => {
  const slug = (req.query.program || '').trim().toLowerCase();
  const pdfUrl = BROCHURE_PDF_MAP[slug];

  if (!pdfUrl) {
    return res.status(404).json({ error: 'Brochure not available for this program.' });
  }

  // 302 redirect — nginx serves the file directly, no streaming through Node
  res.redirect(302, pdfUrl);
});

// --- API: Contact form (with brochure delivery) ---
app.post('/api/send-email', async (req, res) => {
  try {
    const {
      name,
      email,
      phone = '',
      message = '',
      programInterested,
      programTitle,
      currentQualification,
      qualificationDetail = '',
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    if (!programInterested || !currentQualification) {
      return res.status(400).json({ error: 'Program interest and current qualification are required' });
    }

    // Determine PDF availability FIRST — this must always be returned
    const hasPdf = !!(BROCHURE_PDF_MAP[programInterested]);
    const programName = programTitle || programInterested;

    // Log lead to console as fallback (visible in server logs always)
    console.log(`[LEAD] ${new Date().toISOString()} | Name: ${name} | Email: ${email} | Phone: ${phone} | Program: ${programName}`);

    // Attempt email sending — but do NOT block the PDF download if it fails
    const SMTP_PASS = process.env.SMTP_PASS;
    if (SMTP_PASS) {
      try {
        const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
        const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
        const SMTP_USER = process.env.SMTP_USER || 'neuralvarsity@gmail.com';
        const TO_EMAIL = process.env.TO_EMAIL || 'neuralvarsity@gmail.com';

        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: SMTP_PORT,
          secure: SMTP_PORT === 465,
          auth: { user: SMTP_USER, pass: SMTP_PASS },
          tls: { rejectUnauthorized: false },
        });

        const msgText = message && String(message).trim() ? String(message) : '(No message provided)';

        // 1. Notify team
        await transporter.sendMail({
          from: `"NeuralVarsity" <${SMTP_USER}>`,
          to: TO_EMAIL,
          replyTo: email,
          subject: `NeuralVarsity Contact: ${name} – ${programName}`,
          html: `
            <!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
            <body style="font-family:Arial,sans-serif;line-height:1.6;color:#333;max-width:600px;margin:0 auto;padding:20px;">
              <div style="background:linear-gradient(135deg,#1e293b,#334155);padding:24px;border-radius:10px 10px 0 0;text-align:center;">
                <h1 style="color:white;margin:0;font-size:20px;">New Contact / Brochure Request – NeuralVarsity</h1>
              </div>
              <div style="background:#f8fafc;padding:24px;border:1px solid #e2e8f0;border-top:none;">
                <p style="margin:0 0 12px;"><strong>Name:</strong> ${name}</p>
                <p style="margin:0 0 12px;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                <p style="margin:0 0 12px;"><strong>Phone:</strong> ${phone ? `<a href="tel:${phone}">${phone}</a>` : '(Not provided)'}</p>
                <p style="margin:0 0 12px;"><strong>Program interested:</strong> ${programName}</p>
                <p style="margin:0 0 12px;"><strong>Current qualification:</strong> ${currentQualification}${qualificationDetail ? ` (${qualificationDetail})` : ''}</p>
                <div style="margin-top:16px;padding:16px;background:white;border-radius:8px;border-left:4px solid #3b82f6;">
                  <strong>Message:</strong>
                  <p style="margin:8px 0 0;color:#475569;white-space:pre-wrap;">${String(msgText).replace(/\n/g, '<br>')}</p>
                </div>
                <p style="margin:12px 0 0;font-size:13px;color:#64748b;">Brochure has been sent to ${email} automatically.</p>
              </div>
              <div style="background:#1e293b;color:#94a3b8;padding:12px;text-align:center;font-size:12px;border-radius:0 0 10px 10px;">Sent from neuralvarsity.ai contact form.</div>
            </body></html>
          `,
          text: `NeuralVarsity Contact\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || '(Not provided)'}\nProgram: ${programName}\nQualification: ${currentQualification}${qualificationDetail ? ` (${qualificationDetail})` : ''}\n\nMessage:\n${msgText}\n\n---\nBrochure sent to ${email}.`,
        });

        // 2. Send brochure email to user (with PDF attachment if available)
        const brochureHtml = getBrochureHtml(programInterested);
        const userMailOptions = {
          from: `"NeuralVarsity" <${SMTP_USER}>`,
          to: email,
          subject: `Your ${programName} Brochure – NeuralVarsity`,
          html: brochureHtml || `
            <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:20px;">
              <p style="font-size:16px;color:#333;">Hi ${name},</p>
              <p style="font-size:15px;color:#475569;line-height:1.6;">Thanks for your interest in <strong>${programName}</strong>.</p>
              <p style="font-size:15px;color:#475569;line-height:1.6;">${hasPdf ? 'Please find the program brochure attached to this email.' : 'We will send you the program brochure shortly.'}</p>
              <p style="font-size:15px;color:#475569;">Explore: <a href="https://neuralvarsity.ai/programs">neuralvarsity.ai/programs</a> or email <a href="mailto:admissions@neuralvarsity.ai">admissions@neuralvarsity.ai</a>.</p>
              <p style="font-size:15px;color:#475569;">— NeuralVarsity Team</p>
            </div>
          `,
          text: `Hi ${name},\n\nThanks for your interest in ${programName}.\n\n${hasPdf ? 'Please find the program brochure attached.' : 'We will send you the program brochure shortly.'}\n\nExplore: https://neuralvarsity.ai/programs\nEmail: admissions@neuralvarsity.ai\n\n— NeuralVarsity Team`,
        };
        if (hasPdf) {
          const pdfFilePath = path.join(__dirname, 'dist', 'brochures', `${programInterested}.pdf`);
          userMailOptions.attachments = [{
            filename: `NeuralVarsity-${programInterested}-brochure.pdf`,
            path: pdfFilePath,
            contentType: 'application/pdf',
          }];
        }
        await transporter.sendMail(userMailOptions);
      } catch (emailErr) {
        // Email failed but we still allow the PDF download
        console.error('[EMAIL ERROR] Failed to send email:', emailErr.message);
      }
    } else {
      console.warn('[EMAIL SKIPPED] SMTP_PASS not configured — skipping email, PDF download still available.');
    }

    // Always return success with hasPdf so the browser download can proceed
    return res.status(200).json({
      success: true,
      message: 'Request received. Brochure will be sent to your email.',
      hasPdf,
      program: programInterested,
    });
  } catch (err) {
    console.error('Send email error:', err);
    return res.status(500).json({ error: 'Failed to process request' });
  }
});


// --- API: Lead welcome email ---
app.post('/api/send-lead-welcome', async (req, res) => {
  try {
    const { email } = req.body;
    const trimmed = typeof email === 'string' ? email.trim() : '';
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return res.status(400).json({ error: 'Valid email required' });
    }

    const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
    const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
    const SMTP_USER = process.env.SMTP_USER || 'neuralvarsity@gmail.com';
    const SMTP_PASS = process.env.SMTP_PASS;

    if (!SMTP_PASS) {
      return res.status(500).json({ error: 'Email service not configured' });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      tls: { rejectUnauthorized: false },
    });

    const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f8fafc;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" style="max-width:560px;background:#fff;border-radius:12px;box-shadow:0 4px 6px rgba(0,0,0,0.1);overflow:hidden;">
        <tr><td style="padding:32px 24px;background:linear-gradient(135deg,#1e293b,#334155);text-align:center;">
          <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">NeuralVarsity</h1>
          <p style="margin:6px 0 0;color:#94a3b8;font-size:13px;">Data & AI Training</p>
        </td></tr>
        <tr><td style="padding:32px 24px;">
          <h2 style="margin:0 0 16px;color:#1e293b;font-size:20px;">Thanks for contacting us!</h2>
          <p style="margin:0 0 16px;color:#475569;line-height:1.7;">We have received your inquiry and appreciate your interest in NeuralVarsity.</p>
          <p style="margin:0 0 24px;color:#475569;line-height:1.7;"><strong>Need assistance?</strong><br>Email: admissions@neuralvarsity.ai<br>Phone: +91-7997771107</p>
          <a href="https://neuralvarsity.ai/signup" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#1e293b,#334155);color:#fff!important;text-decoration:none;font-weight:600;border-radius:8px;">Create account</a>
        </td></tr>
        <tr><td style="padding:20px 24px;background:#f1f5f9;border-top:1px solid #e2e8f0;text-align:center;">
          <p style="margin:0;color:#64748b;font-size:12px;">neuralvarsity.ai</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>
    `.trim();

    await transporter.sendMail({
      from: `"NeuralVarsity" <${SMTP_USER}>`,
      to: trimmed,
      subject: "Thanks for contacting NeuralVarsity — we've received your inquiry",
      html,
      text: "Thanks for contacting us!\n\nWe have received your inquiry. Our team will get back to you shortly.\n\n— NeuralVarsity Team\nneuralvarsity.ai",
    });

    return res.status(200).json({ success: true, message: 'Welcome email sent' });
  } catch (err) {
    console.error('Lead welcome email error:', err);
    return res.status(500).json({ error: 'Failed to send email' });
  }
});

// --- Static files (React build) ---
const distPath = path.join(__dirname, 'dist');

// Never cache index.html, sw.js, or workbox — ensures fresh app after deploys
app.use((req, res, next) => {
  const p = req.path.toLowerCase();
  if (p === '/' || p === '/index.html' || p.endsWith('/sw.js') || /\/workbox-.*\.js$/.test(p)) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
  next();
});

app.use(express.static(distPath));

// SPA fallback: serve index.html for non-API routes that don't match a file
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`NeuralVarsity server running on http://0.0.0.0:${PORT}`);
});
