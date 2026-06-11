const fs = require('fs');
fs.readdirSync('messages').filter(f => f.endsWith('.json')).forEach(f => {
  const j = JSON.parse(fs.readFileSync('messages/' + f, 'utf8'));
  if (!j.Common) j.Common = {};
  j.Common.clear = 'Clear';
  fs.writeFileSync('messages/' + f, JSON.stringify(j, null, 2) + '\n');
  console.log('✅ Forced clear into ' + f);
});
