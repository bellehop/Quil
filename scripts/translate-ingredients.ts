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

// Same locale list and mapping as above
const targetLocales = [
  'ar', 'bn', 'cs', 'de', 'es', 'et', 'fa', 'fi', 'fr', 'hi', 'hu', 'id',
  'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl', 'no', 'pl', 'pt', 'ru', 'sr',
  'sv', 'ta', 'th', 'tl', 'tr', 'ur', 'vi', 'yue', 'zh'
];

const localeToDeepL: Record<string, deepl.TargetLanguageCode> = {
  ar: 'ar',
  cs: 'cs',
  de: 'de',
  es: 'es',
  et: 'et',
  fi: 'fi',
  fr: 'fr',
  hu: 'hu',
  id: 'id',
  it: 'it',
  ja: 'ja',
  ko: 'ko',
  nl: 'nl',
  no: 'nb',
  pl: 'pl',
  pt: 'pt-PT',
  ru: 'ru',
  sv: 'sv',
  tr: 'tr',
  vi: 'vi',
  zh: 'zh',
  // Unsupported locales will be skipped automatically because they lack mapping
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

  console.log(`Translating ${ingredients.length} ingredients...`);

  for (const ing of ingredients) {
    for (const locale of targetLocales) {
      const deepLCode = localeToDeepL[locale];
      if (!deepLCode) {
        // Unsupported locale – skip
        continue;
      }

      // Check if translation already exists
      const { data: existing } = await supabase
        .from('ingredient_translations')
        .select('id')
        .eq('ingredient_id', ing.id)
        .eq('locale', locale)
        .maybeSingle();

      if (existing) continue;

      try {
        // Translate a single string – returns a single TextResult, not an array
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

        if (insertError) throw insertError;
        console.log(`✅ ${ing.name_en} -> ${locale}`);
      } catch (err) {
        console.error(`❌ Failed for ${ing.name_en} (${locale}):`, err);
      }
    }
  }

  console.log('Ingredient translation complete.');
}

translateIngredients().catch(console.error);