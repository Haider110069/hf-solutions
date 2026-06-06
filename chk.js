const fs = require('fs');
const html = fs.readFileSync('admin/panel.html', 'utf8');
const re = /<script>([\s\S]*?)<\/script>/g;
let m, ok = true, i = 0;
while ((m = re.exec(html)) !== null) {
  try { new Function(m[1]); }
  catch(e) { console.error('block ' + i + ': ' + e.message); ok = false; }
  i++;
}
console.log(ok ? 'JS OK' : 'ERRORS');
