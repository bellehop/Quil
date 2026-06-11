const fs = require('fs');
const files = fs.readdirSync('messages').filter(f => f.endsWith('.json'));
for (const file of files) {
  if (file === 'en.json') continue; 
  let json = JSON.parse(fs.readFileSync('messages/' + file, 'utf8'));
  let changed = false;
  function traverse(obj) {
    for (let key in obj) {
      if (typeof obj[key] === 'string') {
        // Match: {count, <translated_plural>, <translated_one> {text} <translated_other> {text}}
        const regex = /\{count, \w+, \w+ (\{[^}]*\}) \w+ (\{[^}]*\})\}/g;
        if (regex.test(obj[key])) {
          obj[key] = obj[key].replace(regex, '{count, plural, one $1 other $2}');
          changed = true;
        }
      } else if (typeof obj[key] === 'object') {
        traverse(obj[key]);
      }
    }
  }
  traverse(json);
  if (changed) {
    fs.writeFileSync('messages/' + file, JSON.stringify(json, null, 2) + '\n');
    console.log('✅ Fixed ICU plurals in ' + file);
  }
}
console.log('Done.');
