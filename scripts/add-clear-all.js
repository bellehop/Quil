const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../messages');

const translations = {
  ar: 'مسح الكل',
  bn: 'সব সাফ করুন',
  cs: 'Vymazat vše',
  de: 'Alles löschen',
  en: 'Clear All',
  es: 'Limpiar todo',
  et: 'Tühjenda kõik',
  fa: 'پاک کردن همه',
  fi: 'Tyhjennä kaikki',
  fr: 'Tout effacer',
  hi: 'सभी साफ़ करें',
  hu: 'Összes törlése',
  id: 'Hapus semua',
  it: 'Cancella tutto',
  ja: 'すべてクリア',
  ko: '전체 지우기',
  ml: 'എല്ലാം മായ്ക്കുക',
  ms: 'Padam semua',
  ne: 'सबै खाली गर्नुहोस्',
  nl: 'Alles wissen',
  no: 'Tøm alt',
  pl: 'Wyczyść wszystko',
  pt: 'Limpar tudo',
  ru: 'Очистить все',
  sr: 'Obriši sve',
  sv: 'Rensa alla',
  ta: 'அனைத்தையும் அழி',
  th: 'ล้างทั้งหมด',
  tl: 'I-clear lahat',
  tr: 'Tümünü temizle',
  ur: 'سب صاف کریں',
  vi: 'Xóa tất cả',
  yue: '清除全部',
  zh: '清除全部',
};

fs.readdirSync(messagesDir).forEach(file => {
  if (!file.endsWith('.json')) return;
  const lang = path.basename(file, '.json');
  const filePath = path.join(messagesDir, file);

  const content = fs.readFileSync(filePath, 'utf8');
  let json;
  try {
    json = JSON.parse(content);
  } catch (err) {
    console.error(`Error parsing ${file}:`, err);
    return;
  }

  if (!json.ProductTypeFilter) {
    json.ProductTypeFilter = {};
  }

  if (!json.ProductTypeFilter.clearAll) {
    const translation = translations[lang];
    if (!translation) {
      console.warn(`⚠️ No translation for ${lang}, skipping.`);
      return;
    }
    json.ProductTypeFilter.clearAll = translation;
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n');
    console.log(`✅ Added clearAll to ${file}`);
  } else {
    console.log(`⏭️  clearAll already exists in ${file}`);
  }
});