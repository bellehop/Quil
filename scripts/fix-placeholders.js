const fs = require('fs');
const path = require('path');

const replacements = {
  // Date (maps to {date})
  'jahr': 'date', 'año': 'date', 'année': 'date', 'anno': 'date',
  'ano': 'date', 'år': 'date', 'datum': 'date', 'dato': 'date',
  'data': 'date', 'fecha': 'date', 'tarih': 'date',
  // Count
  'anzahl': 'count', 'aantal': 'count', 'getal': 'count', 'antal': 'count',
  'contar': 'count', 'contagem': 'count', 'nombre': 'count', 'numero': 'count',
  'hitung': 'count', 'telling': 'count', 'liczba': 'count', 'antall': 'count', 'cuenta': 'count',
  // Current
  'aktuell': 'current', 'actual': 'current', 'actuel': 'current', 'actuelle': 'current',
  'huidige': 'current', 'nuvarande': 'current', 'attuale': 'current', 'atual': 'current',
  'aktualna': 'current', 'huidig': 'current', 'jooksev': 'current', 'saat ini': 'current',
  // Year
  'tahun': 'year', 'rok': 'year', 'jaar': 'year',
  // Total
  'insgesamt': 'total', 'totale': 'total', 'celkem': 'total', 'kogusumma': 'total',
  // Product
  'produkt': 'product', 'produit': 'product', 'producto': 'product', 'produto': 'product',
  'produk': 'product', 'prodotto': 'product', 'tuote': 'product', 'toode': 'product',
  // Platform
  'plattform': 'platform', 'plateforme': 'platform', 'plataforma': 'platform', 'platforma': 'platform',
  'platvorm': 'platform', 'piattaforma': 'platform', 'platformon': 'platform', 'alustalla': 'platform',
  'platvormil': 'platform', 'platformie': 'platform',
  // Search
  'suche': 'search', 'recherche': 'search', 'buscar': 'search', 'cari': 'search',
  'pencarian': 'search', 'zoek': 'search', 'zoeken': 'search', 'arama': 'search', 'procurar': 'search',
  // Filter
  'filtro': 'filter', 'filtre': 'filter', 'filtr': 'filter',
  // Types
  'typen': 'types', 'typer': 'types', 'tipos': 'types', 'tipler': 'types',
  'typy': 'types', 'jenis': 'types', 'tipologia': 'types',
};

function replacePlaceholders(text) {
  let result = text;
  for (const [langWord, stdWord] of Object.entries(replacements)) {
    const regex = new RegExp(`\\{${langWord}(?=[, }])`, 'gi');
    result = result.replace(regex, `{${stdWord}`);
  }
  result = result.replace(/\{productTit\}/gi, '{productTitle}');
  return result;
}

const messagesDir = path.join(__dirname, '../messages');
const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.json'));

for (const file of files) {
  const filePath = path.join(messagesDir, file);
  let json = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  function traverse(obj) {
    for (let key in obj) {
      if (typeof obj[key] === 'string') {
        obj[key] = replacePlaceholders(obj[key]);
      } else if (typeof obj[key] === 'object') {
        traverse(obj[key]);
      }
    }
  }
  traverse(json);

  if (file === 'en.json') {
    if (!json.Common) json.Common = {};
    if (!json.Common.clear) {
      json.Common.clear = 'Clear';
      console.log('➕ Added "clear": "Clear" to en.json Common namespace');
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n');
  console.log(`✅ Fixed ${file}`);
}

console.log('\n🎉 All translation files standardized.');