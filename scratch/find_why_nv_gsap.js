const fs = require('fs');
const path = require('path');

const file2 = 'c:\\Users\\victus\\Desktop\\neuralvarsity\\dist\\assets\\Index-Cay9kyp-.js';

function inspect(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Let's search for the useEffect with scrollTrigger trigger:
  const idx = content.indexOf('scrollTrigger:');
  if (idx !== -1) {
    console.log('[FOUND] scrollTrigger in Index-Cay9kyp-.js:');
    console.log(content.substring(idx - 150, idx + 400));
  } else {
    console.log('[NOT FOUND] scrollTrigger in Index-Cay9kyp-.js');
  }

  // Let's find section with ref:i
  const sectionIdx = content.indexOf('className:"relative h-screen"');
  if (sectionIdx !== -1) {
    console.log('[FOUND] section with ref in Index-Cay9kyp-.js:');
    console.log(content.substring(sectionIdx - 100, sectionIdx + 300));
  }
}

inspect(file2);
