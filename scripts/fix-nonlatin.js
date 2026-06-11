const fs = require('fs');
const files = fs.readdirSync('messages').filter(f => f.endsWith('.json'));
const replacements = {
  // Arabic
  'السنة': 'year', 'عدد': 'count', 'الحالية': 'current', 'الإجمالي': 'total',
  'منتج': 'product', 'المنصة': 'platform', 'بحث': 'search', 'فلتر': 'filter',
  'بريد إلكتروني': 'email', 'أنواع': 'types', 'عنوان المنتج': 'productTitle',
  // Persian (Farsi)
  'سال': 'year', 'تعداد': 'count', 'جاری': 'current', 'مجموع': 'total',
  'محصول': 'product', 'پلتفرم': 'platform', 'جستجو': 'search', 'فیلتر': 'filter',
  'ایمیل': 'email', 'انواع': 'types', 'عنوان محصول': 'productTitle',
  // Urdu
  'موجودہ': 'current', 'کل': 'total',
  'مصنوعات': 'product', 'پلیٹ فارم': 'platform', 'تلاش': 'search', 'فلٹر': 'filter',
  'ای میل': 'email', 'اقسام': 'types', 'مصنوعات کا عنوان': 'productTitle',
  // Hindi
  'साल': 'year', 'गिनती': 'count', 'वर्तमान': 'current', 'कुल': 'total',
  'उत्पाद': 'product', 'मंच': 'platform', 'खोज': 'search', 'फ़िल्टर': 'filter',
  'ईमेल': 'email', 'प्रकार': 'types', 'उत्पाद शीर्षक': 'productTitle'
};
for (const file of files) {
  let json = JSON.parse(fs.readFileSync('messages/' + file, 'utf8'));
  let changed = false;
  function traverse(obj) {
    for (let key in obj) {
      if (typeof obj[key] === 'string') {
        for (const [orig, std] of Object.entries(replacements)) {
          const regex = new RegExp(`\\{${orig}\\}`, 'g');
          if (regex.test(obj[key])) {
            obj[key] = obj[key].replace(regex, `{${std}}`);
            changed = true;
          }
        }
      } else if (typeof obj[key] === 'object') {
        traverse(obj[key]);
      }
    }
  }
  
  traverse(json);
  
  if (changed) {
    fs.writeFileSync('messages/' + file, JSON.stringify(json, null, 2) + '\n');
    console.log('✅ Fixed ' + file);
  }
}
console.log('Done.');
