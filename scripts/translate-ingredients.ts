import { createClient } from '@supabase/supabase-js';
import * as deepl from 'deepl-node';
import dotenv from 'dotenv';
import pLimit from 'p-limit';

dotenv.config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const translator = new deepl.Translator(process.env.DEEPL_API_KEY!);
const limit = pLimit(5);

const targetLocales = [
  'ar', 'bn', 'cs', 'de', 'es', 'et', 'fa', 'fi', 'fr', 'hi', 'hu', 'id',
  'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl', 'no', 'pl', 'pt', 'ru', 'sr',
  'sv', 'ta', 'th', 'tl', 'tr', 'ur', 'vi', 'yue', 'zh'
];

const localeToDeepL: Record<string, deepl.TargetLanguageCode> = {
  ar: 'ar', cs: 'cs', de: 'de', es: 'es', et: 'et', fi: 'fi',
  fr: 'fr', hu: 'hu', id: 'id', it: 'it', ja: 'ja', ko: 'ko',
  nl: 'nl', no: 'nb', pl: 'pl', pt: 'pt-PT', ru: 'ru', sv: 'sv',
  tr: 'tr', vi: 'vi', zh: 'zh',
};

async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      const delay = 2 ** i * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw new Error('Unreachable');
}

async function translateIngredients() {
  const { data: ingredients, error } = await supabase
    .from('ingredients')
    .select('id, name_en');

  if (error || !ingredients) {
    console.error('Error fetching ingredients:', error);
    return;
  }

  console.log(`Translating ${ingredients.length} ingredients across ${targetLocales.length} locales...`);

  // Loop by LOCALE first so we only have to fetch existing translations once per language
  for (const locale of targetLocales) {
    const deepLCode = localeToDeepL[locale];
    if (!deepLCode) continue;

    console.log(`\n🌍 Processing locale: ${locale}`);

    // Fetch existing translations for this specific locale
    const { data: existingIng } = await supabase
      .from('ingredient_translations')
      .select('ingredient_id')
      .eq('locale', locale);
      
    const translatedIngIds = new Set(existingIng?.map(t => t.ingredient_id) || []);

    // Loop through ingredients
    for (const ing of ingredients) {
      // Skip if already translated
      if (translatedIngIds.has(ing.id)) {
        // Silently skipping here to keep the terminal clean, 
        // but you can uncomment the next line if you want to see the skips
        // console.log(`⏭️ Skipping ${ing.name_en} (${locale}) – already exists`);
        continue;
      }

      try {
        const result = await limit(() =>
          withRetry(() => translator.translateText(ing.name_en, 'en', deepLCode))
        ) as deepl.TextResult;

        const { error: insertError } = await supabase
          .from('ingredient_translations')
          .insert({
            ingredient_id: ing.id,
            locale,
            name: result.text,
          });

        // Safely check for duplicate key violation (just in case of race conditions)
        if (insertError && !insertError.message?.includes('duplicate key')) {
          throw insertError;
        }

        if (!insertError) {
          console.log(`✅ ${ing.name_en} (${locale})`);
        }
      } catch (err: any) {
        // Stop immediately if DeepL quota is exhausted
        if (err.message?.includes('Quota') || err.message?.includes('Exceeded')) {
          console.error('🚨 DeepL quota exhausted. Stopping script.');
          return; // This exits the entire function
        }
        console.error(`❌ Failed for ${ing.name_en} (${locale}):`, err);
      }
    }
  }

  console.log('\n✅ Ingredient translation complete.');
}

translateIngredients().catch(console.error);