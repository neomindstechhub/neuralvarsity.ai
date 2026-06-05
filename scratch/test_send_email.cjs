const http = require('http');

const payload = JSON.stringify({
  name: 'Test User',
  email: 'test@example.com',
  phone: '9999999999',
  programInterested: 'data-analytics',
  programTitle: 'Professional Program in Data Analytics with Generative AI',
  currentQualification: 'Brochure Request',
  message: 'Brochure requested via quick download popup.'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/send-email',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk.toString());
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response body:', body);
    try {
      const json = JSON.parse(body);
      console.log('hasPdf:', json.hasPdf);
      console.log('program:', json.program);
    } catch(e) {}
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(payload);
req.end();
