const fs = require('fs');
const code = fs.readFileSync('dist/assets/Index-Cay9kyp-.js', 'utf8');

// Find jsx("h2" to understand what h2 elements exist in program cards
let pos = 0;
let count = 0;
while (count < 20) {
  const idx = code.indexOf('jsx("h2"', pos);
  if (idx === -1) break;
  console.log('h2 at ' + idx + ':');
  console.log(code.slice(idx - 50, idx + 200));
  console.log('---');
  pos = idx + 1;
  count++;
}
