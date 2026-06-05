const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const assetDir = 'c:\\\\Users\\\\victus\\\\Desktop\\\\neuralvarsity\\\\dist\\\\assets';
const files = ['Index-CQTbB8iz.js', 'Index-Cay9kyp-.js', 'index-30HgwUV4.js'];

files.forEach(name => {
  const filePath = path.join(assetDir, name);
  if (!fs.existsSync(filePath)) {
    console.log(`[FILE MISSING] ${name}`);
    return;
  }
  
  try {
    esbuild.buildSync({
      entryPoints: [filePath],
      write: false,
      bundle: false,
      logLevel: 'silent',
      format: 'esm'
    });
    console.log(`[SYNTAX OK] ${name} is perfectly valid ESM Javascript!`);
  } catch (err) {
    console.error(`[SYNTAX ERROR] in ${name}:`);
    if (err.errors) {
      err.errors.forEach(e => {
        console.error(`  Line ${e.location.line}, Col ${e.location.column}: ${e.text}`);
        if (e.location.lineText) {
          console.error(`  > ${e.location.lineText}`);
        }
      });
    } else {
      console.error(err.message);
    }
  }
});
