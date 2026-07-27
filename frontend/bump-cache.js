const fs = require('fs');
const path = require('path');
const dir = 'e:/Pranav/OpenSource/Bookly/frontend';

fs.readdirSync(dir).filter(f => f.endsWith('.html')).forEach(f => {
  const p = path.join(dir, f);
  let c = fs.readFileSync(p, 'utf8');
  
  c = c.replace(/css\/style\.css\?v=\d+/g, 'css/style.css?v=8');
  
  fs.writeFileSync(p, c);
});
