const fs = require('fs');
const code = fs.readFileSync('dist/assets/Index-Cay9kyp-.js', 'utf8');

// Search for program card title text
const terms = ['Data Analytics with Generative', 'Data Science with Generative', 'Applied AI', 'Download Brochure'];
terms.forEach(term => {
  const idx = code.indexOf(term);
  if (idx !== -1) {
    console.log('\n=== Found "' + term + '" at ' + idx + ' ===');
    console.log(code.slice(idx - 150, idx + 200));
  } else {
    console.log('\n[NOT FOUND] "' + term + '"');
  }
});
