import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Use service role key for admin write access
);

const DEEPL_API_KEY = process.env.DEEPL_API_KEY;
const DEEPL_API_URL = 'https://api-free.deepl.com/v2/translate'; // Free tier endpoint

async function translateText(text: string, targetLang: string): Promise<string | null> {
  if (!text) return null;
  try {
    const response = await fetch(DEEPL_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `DeepL-Auth-Key ${DEEPL_API_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        text: text,
        target_lang: targetLang,
        source_lang: 'EN',
      }),
    });
    if (!response.ok) {
      console.error(`DeepL API error: ${response.status}`);
      return text; // fallback
    }
    const data = await response.json();
    return data.translations?.[0]?.text || text;
  } catch (err) {
    console.error('Translation fetch failed:', err);
    return text;
  }
}

async function main() {
  if (!DEEPL_API_KEY) {
    console.error('Error: DEEPL_API_KEY is missing in .env.local');
    process.exit(1);
  }

  console.log('Fetching products to translate...');
  const { data: products, error } = await supabase
    .from('products')
    .select('id, title, description');

  if (error || !products) {
    console.error('Error fetching products:', error);
    return;
  }

  console.log(`Found ${products.length} products. Starting translation to ZH...`);

  for (const product of products) {
    try {
      console.log(`Processing product: ${product.id} - ${product.title}`);

      // Translate fields
      const translatedTitle = await translateText(product.title, 'ZH');
      const translatedDesc = await translateText(product.description, 'ZH');

      // Insert into product_translations
      const { error: upsertError } = await supabase
        .from('product_translations')
        .upsert({
          product_id: product.id,
          locale: 'zh',
          title: translatedTitle,
          description: translatedDesc,
        }, {
          onConflict: 'product_id,locale'
        });

      if (upsertError) {
        console.error(`Failed to save translation for ${product.id}:`, upsertError);
        continue;
      }

      // Update available_locales on the parent product (using the RPC)
      const { error: updateError } = await supabase
        .rpc('add_locale_to_product', {
          p_product_id: product.id,
          p_locale: 'zh'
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

  console.log('Translation complete!');
}

main();