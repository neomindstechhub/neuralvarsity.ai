const fs = require('fs');

['Index-CQTbB8iz.js', 'Index-Cay9kyp-.js'].forEach(name => {
  const content = fs.readFileSync('dist/assets/' + name, 'utf8');

  // Check for the outer card - look for the broken card container className
  // Our regex replaced it incorrectly, stripping the hover/transition classes
  const idx = content.indexOf('flex flex-col gap-1.5 sm:gap-3 w-full"');
  if (idx !== -1) {
    console.log(name + ' - found patched outer card className:');
    console.log(content.slice(idx - 300, idx + 100));
  } else {
    console.log(name + ' - outer card className not found as patched');
    // Find whatever we have
    const idx2 = content.indexOf('group rounded-2xl border border-white/20 bg-white/[0.12]');
    if (idx2 !== -1) {
      console.log('  Found group rounded-2xl at ' + idx2 + ':');
      console.log('  ' + content.slice(idx2, idx2 + 400));
    }
  }
  console.log('');
});
