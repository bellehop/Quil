const fs = require('fs');
const path = require('path');
const messagesDir = path.join(__dirname, '../messages');
const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.json'));

const replacements = {
  // European
  'jahr': 'date', 'año': 'date', 'année': 'date', 'anno': 'date', 'ano': 'date', 'år': 'date', 'datum': 'date', 'dato': 'date', 'data': 'date', 'fecha': 'date', 'tarih': 'date',
  'anzahl': 'count', 'aantal': 'count', 'getal': 'count', 'antal': 'count', 'contar': 'count', 'contagem': 'count', 'nombre': 'count', 'numero': 'count', 'hitung': 'count', 'telling': 'count', 'liczba': 'count', 'antall': 'count', 'cuenta': 'count',
  'aktuell': 'current', 'actual': 'current', 'actuel': 'current', 'actuelle': 'current', 'huidige': 'current', 'nuvarande': 'current', 'attuale': 'current', 'atual': 'current', 'aktualna': 'current', 'huidig': 'current', 'jooksev': 'current',
  'tahun': 'year', 'rok': 'year', 'jaar': 'year',
  'insgesamt': 'total', 'totale': 'total', 'celkem': 'total', 'kogusumma': 'total',
  'produkt': 'product', 'produit': 'product', 'producto': 'product', 'produto': 'product', 'produk': 'product', 'prodotto': 'product', 'tuote': 'product', 'toode': 'product',
  'plattform': 'platform', 'plateforme': 'platform', 'plataforma': 'platform', 'platforma': 'platform', 'platvorm': 'platform', 'piattaforma': 'platform',
  'suche': 'search', 'recherche': 'search', 'buscar': 'search', 'cari': 'search', 'pencarian': 'search', 'zoek': 'search', 'zoeken': 'search', 'arama': 'search', 'procurar': 'search',
  'filtro': 'filter', 'filtre': 'filter', 'filtr': 'filter',
  'typen': 'types', 'typer': 'types', 'tipos': 'types', 'tipler': 'types', 'typy': 'types', 'jenis': 'types',
  // Arabic
  'السنة': 'year', 'عدد': 'count', 'الحالية': 'current', 'الإجمالي': 'total', 'منتج': 'product', 'المنصة': 'platform', 'بحث': 'search', 'فلتر': 'filter', 'أنواع': 'types',
  // Persian
  'سال': 'year', 'تعداد': 'count', 'جاری': 'current', 'مجموع': 'total', 'محصول': 'product', 'پلتفرم': 'platform', 'جستجو': 'search', 'فیلتر': 'filter', 'انواع': 'types',
  // Urdu
  'موجودہ': 'current', 'کل': 'total', 'مصنوعات': 'product', 'پلیٹ فارم': 'platform', 'تلاش': 'search', 'فلٹر': 'filter', 'اقسام': 'types',
  // Hindi
  'साल': 'year', 'गिनती': 'count', 'वर्तमान': 'current', 'कुल': 'total', 'उत्पाद': 'product', 'मंच': 'platform', 'खोज': 'search', 'फ़िल्टर': 'filter', 'प्रकार': 'types',
  // Russian
  'год': 'year', 'количество': 'count', 'текущая': 'current', 'всего': 'total', 'продукт': 'product', 'платформа': 'platform', 'поиск': 'search', 'фильтр': 'filter', 'типы': 'types',
  // Chinese
  '年': 'year', '数量': 'count', '当前': 'current', '总共': 'total', '产品': 'product', '平台': 'platform', '搜索': 'search', '筛选': 'filter', '类型': 'types',
  // Japanese
  '数': 'count', '現在': 'current', '合計': 'total', '製品': 'product', 'プラットフォーム': 'platform', '検索': 'search', 'フィルター': 'filter', 'タイプ': 'types',
  // Korean
  '년': 'year', '수': 'count', '현재': 'current', '총': 'total', '제품': 'product', '플랫폼': 'platform', '검색': 'search', '필터': 'filter', '유형': 'types',
  // Thai
  'ปี': 'year', 'จำนวน': 'count', 'ปัจจุบัน': 'current', 'ทั้งหมด': 'total', 'ผลิตภัณฑ์': 'product', 'แพลตฟอร์ม': 'platform', 'ค้นหา': 'search', 'กรอง': 'filter', 'ประเภท': 'types',
  // Vietnamese
  'năm': 'year', 'số lượng': 'count', 'hiện tại': 'current', 'tổng': 'total', 'sản phẩm': 'product', 'nền tảng': 'platform', 'tìm kiếm': 'search', 'bộ lọc': 'filter', 'loại': 'types',
  // Bengali
  'বছর': 'year', 'গণনা': 'count', 'বর্তমান': 'current', 'মোট': 'total', 'পণ্য': 'product', 'প্ল্যাটফর্ম': 'platform', 'অনুসন্ধান': 'search', 'ফিল্টার': 'filter', 'প্রকারভেদ': 'types',
  // Serbian
  'godina': 'year', 'broj': 'count', 'trenutna': 'current', 'ukupno': 'total', 'proizvod': 'product', 'platforma': 'platform', 'pretraga': 'search', 'tipovi': 'types',
  // Turkish
  'yıl': 'year', 'sayı': 'count', 'şu anki': 'current', 'toplam': 'total', 'ürün': 'product', 'arama': 'search', 'filtre': 'filter', 'türler': 'types',
};

function replacePlaceholders(text) {
  let result = text;
  for (const [langWord, stdWord] of Object.entries(replacements)) {
    const regex = new RegExp(`\\{${langWord}(?=[ ,}])`, 'g');
    result = result.replace(regex, `{${stdWord}`);
  }
  return result;
}

for (const file of files) {
  const filePath = path.join(messagesDir, file);
  let json = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let changed = false;

  function traverse(obj) {
    for (let key in obj) {
      if (typeof obj[key] === 'string') {
        const newVal = replacePlaceholders(obj[key]);
        if (newVal !== obj[key]) {
          obj[key] = newVal;
          changed = true;
        }
      } else if (typeof obj[key] === 'object') {
        traverse(obj[key]);
      }
    }
  }
  traverse(json);

  if (changed) {
    fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n');
    console.log(`✅ Fixed ${file}`);
  } else {
    console.log(`⏭️ Skipped ${file}`);
  }
}
console.log('Done.');
