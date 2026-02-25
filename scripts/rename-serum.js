const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../messages');
const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.json'));

files.forEach(file => {
  const filePath = path.join(messagesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const json = JSON.parse(content);

  if (json.ProductTypes && json.ProductTypes.Serum !== undefined) {
    // Preserve old value
    json.ProductTypes['Hair Serum'] = json.ProductTypes.Serum;
    delete json.ProductTypes.Serum;

    fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n', 'utf8');
    console.log(`Updated ${file} (key renamed, old value kept)`);
  } else {
    console.log(`Skipped ${file} (no "Serum" key in ProductTypes)`);
  }
});