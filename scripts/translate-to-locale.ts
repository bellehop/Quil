import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import process from 'process';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const DEEPL_API_KEY = process.env.DEEPL_API_KEY;
const DEEPL_API_URL = 'https://api-free.deepl.com/v2/translate'; // Free endpoint

async function translateText(text: string, targetLang: string): Promise<string | null> {
  if (!text) return null;
  try {
    const response = await fetch(DEEPL_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `DeepL-Auth-Key ${DEEPL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: [text],
        target_lang: targetLang,
        source_lang: 'EN',
      }),
    });
    if (!response.ok) {
      console.error(`DeepL API error: ${response.status}`);
      return text; // fallback to original
    }
    const data = await response.json();
    return data.translations?.[0]?.text || text;
  } catch (err) {
    console.error('Translation fetch failed:', err);
    return text;
  }
}

async function main() {
  const targetLang = process.argv[2]; // e.g., "ES", "FR", "DE"
  if (!targetLang) {
    console.error('Usage: npx ts-node scripts/translate-to-locale.ts <TARGET_LANG>');
    process.exit(1);
  }

  const locale = targetLang.toLowerCase(); // store lowercase in DB

  console.log(`Fetching products to translate to ${targetLang} (${locale})...`);
  const { data: products, error } = await supabase
    .from('products')
    .select('id, title, description');

  if (error || !products) {
    console.error('Error fetching products:', error);
    return;
  }

  console.log(`Found ${products.length} products.`);

  for (const product of products) {
    try {
      // Check if translation already exists for this locale
      const { data: existing } = await supabase
        .from('product_translations')
        .select('id')
        .eq('product_id', product.id)
        .eq('locale', locale)
        .maybeSingle();

      if (existing) {
        console.log(`Skipping ${product.id} – already translated to ${locale}`);
        continue;
      }

      console.log(`Translating product: ${product.id} - ${product.title}`);

      const translatedTitle = await translateText(product.title, targetLang);
      // Option: translate description only if you want; set to null if skipping
      const translatedDesc = product.description
        ? await translateText(product.description, targetLang)
        : null;

      // Insert/upsert into product_translations
      const { error: upsertError } = await supabase
  .from('product_translations')
  .upsert(
    {
      product_id: product.id,
      locale: locale,
      title: translatedTitle,
      description: translatedDesc,
    },
    {
      onConflict: 'product_id,locale', // ✅ comma‑separated string
    }
  );

      if (upsertError) {
        console.error(`Failed to save translation for ${product.id}:`, upsertError);
        continue;
      }

      // Update available_locales on the parent product
      const { error: updateError } = await supabase
        .rpc('add_locale_to_product', {
          p_product_id: product.id,
          p_locale: locale,
        });

      if (updateError) {
        console.error(`Failed to update available_locales for ${product.id}:`, updateError);
      } else {
        console.log(`✅ Saved translation and updated locales for ${product.id}`);
      }

      // Rate limiting – be gentle with DeepL free tier
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (err) {
      console.error(`Error processing product ${product.id}:`, err);
    }
  }

  console.log(`Translation to ${targetLang} complete!`);
}

main();