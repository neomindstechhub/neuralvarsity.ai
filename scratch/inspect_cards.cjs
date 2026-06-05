const fs = require('fs');

['Index-CQTbB8iz.js', 'Index-Cay9kyp-.js'].forEach(name => {
  const content = fs.readFileSync('dist/assets/' + name, 'utf8');

  // Check the card structure
  const idx = content.indexOf('flex flex-col sm:flex-row items-start gap-2 sm:gap-3 w-full');
  const idx2 = content.indexOf('hover:-translate-y-0.5');
  
  console.log(name);
  console.log('  flex-col layout:', idx !== -1 ? 'FOUND at ' + idx : 'NOT FOUND');
  console.log('  hover:-translate-y-0.5:', idx2 !== -1 ? 'FOUND at ' + idx2 : 'NOT FOUND');
  
  if (idx2 !== -1) {
    console.log('  Context around hover:-translate-y-0.5:');
    console.log('  ' + content.slice(idx2 - 50, idx2 + 300));
  }
  console.log('');
});
