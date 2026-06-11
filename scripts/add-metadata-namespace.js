const fs = require('fs');
const path = require('path');

const messagesDir = path.join(process.cwd(), 'messages');
const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.json'));

const metadataObj = {
  defaultTitle: 'Quillabel', // Changed from Quill
  defaultProductTitle: 'Product Details'
};

for (const file of files) {
  const filePath = path.join(messagesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const json = JSON.parse(content);

  // Overwrite or add the Metadata namespace
  json.Metadata = metadataObj; 
  
  fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n', 'utf8');
  console.log(`✅ Updated Metadata in ${file}`);
}
