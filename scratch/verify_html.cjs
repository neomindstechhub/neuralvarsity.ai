/**
 * Quick test: Verify the brochure modal script is in the served HTML
 */
const http = require('http');
http.get('http://localhost:3000/', res => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    console.log('cache-control header:', res.headers['cache-control']);
    console.log('\n--- Checking for modal script presence ---');
    console.log('Has IIFE running log:', body.includes('[NV] IIFE running'));
    console.log('Has handleBrochureSubmit:', body.includes('handleBrochureSubmit'));
    console.log('Has brochure-modal-controller:', body.includes('nv-brochure-modal-controller'));
    console.log('Has window.location.href = pdfUrl:', body.includes('window.location.href = pdfUrl'));
    console.log('Has download-brochure endpoint:', body.includes('download-brochure'));
    
    // Extract and show the script tag
    const start = body.indexOf('<script id="nv-brochure-modal-controller"');
    const end = body.indexOf('</script>', start) + 9;
    if (start !== -1) {
      console.log('\n--- Script tag (first 500 chars) ---');
      console.log(body.slice(start, start + 500));
    }
  });
}).on('error', e => console.error(e.message));
