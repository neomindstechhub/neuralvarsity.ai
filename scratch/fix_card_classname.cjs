const fs = require('fs');
const path = require('path');

const assetDir = 'c:\\Users\\victus\\Desktop\\neuralvarsity\\dist\\assets';

const files = ['Index-CQTbB8iz.js', 'Index-Cay9kyp-.js'];

files.forEach(name => {
  const filePath = path.join(assetDir, name);
  let content = fs.readFileSync(filePath, 'utf8');

  // The regex in the previous patch replaced the className ending with
  // 'w-full"' which truncated the string, leaving:
  //   "...flex flex-col gap-1.5 sm:gap-3 w-full" transition-all duration-300 ..."
  // We need to fix it back to properly include all original hover/transition classes.
  
  // Target the broken string (ends prematurely with w-full" then space)
  const badStr = 'className:"group rounded-2xl border border-white/20 bg-white/[0.12] backdrop-blur-xl px-3 py-3.5 sm:px-5 sm:py-4 md:px-6 md:py-5 flex flex-col gap-1.5 sm:gap-3 w-full" transition-all duration-300 hover:bg-white/[0.16] hover:border-white/30 hover:shadow-[0_8px_32px_rgba(34,211,238,0.15),0_0_0_1px_rgba(255,255,255,0.08)] hover:-translate-y-0.5';
  const goodStr = 'className:"group rounded-2xl border border-white/20 bg-white/[0.12] backdrop-blur-xl px-3 py-3.5 sm:px-5 sm:py-4 md:px-6 md:py-5 flex flex-col gap-1.5 sm:gap-3 transition-all duration-300 hover:bg-white/[0.16] hover:border-white/30 hover:shadow-[0_8px_32px_rgba(34,211,238,0.15),0_0_0_1px_rgba(255,255,255,0.08)] hover:-translate-y-0.5';

  if (content.includes(badStr)) {
    content = content.replace(badStr, goodStr);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('[FIXED] ' + name);
  } else {
    console.log('[NOT FOUND] bad string in ' + name + ' - inspecting...');
    // Show what we actually have around the area
    const idx = content.indexOf('flex flex-col gap-1.5 sm:gap-3 w-full');
    if (idx !== -1) {
      console.log('  Found at ' + idx + ':');
      console.log('  ' + content.slice(idx - 50, idx + 400));
    }
  }
});
