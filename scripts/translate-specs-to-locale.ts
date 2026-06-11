import { createClient } from '@supabase/supabase-js'
import * as deepl from 'deepl-node'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const translator = new deepl.Translator(process.env.DEEPL_API_KEY!)

const targetLocale = process.argv[2]?.toLowerCase()
if (!targetLocale) {
  console.error('Usage: npx ts-node scripts/translate-specs-to-locale.ts <locale>')
  process.exit(1)
}

const localeToDeepL: Record<string, deepl.TargetLanguageCode> = {
  ar: 'ar', cs: 'cs', de: 'de', es: 'es', et: 'et', fi: 'fi',
  fr: 'fr', hu: 'hu', id: 'id', it: 'it', ja: 'ja', ko: 'ko',
  nl: 'nl', no: 'nb', pl: 'pl', pt: 'pt-PT', ru: 'ru', sv: 'sv',
  tr: 'tr', vi: 'vi', zh: 'zh',
};

const deeplTargetLang = localeToDeepL[targetLocale];
if (!deeplTargetLang) {
  console.error(`❌ No DeepL mapping for locale: ${targetLocale}`);
  process.exit(1);
}

async function run() {
  console.log(`Starting SPEC translation for: ${targetLocale} (DeepL: ${deeplTargetLang})...`)

  // 1. Fetch all specs that have an application text
  const { data: specs, error } = await supabase
    .from('specs')
    .select('id, application')
    .not('application', 'is', null)
    .neq('application', '');

  if (error || !specs) {
    console.error('Error fetching specs:', error)
    return
  }

  console.log(`Found ${specs.length} specs with application text.`)

  // 2. Check which ones are already translated
  const { data: existingTranslations } = await supabase
    .from('spec_translations')
    .select('spec_id')
    .eq('locale', targetLocale);

  const translatedSpecIds = new Set(existingTranslations?.map(t => t.spec_id) || []);

  // 3. Loop and translate
  for (const [index, spec] of specs.entries()) {
    try {
      if (translatedSpecIds.has(spec.id)) {
        console.log(`⏭️ Skipping spec ${spec.id} – already translated to ${targetLocale}`);
        continue;
      }

      console.log(
        `[${index + 1}/${specs.length}] Translating spec ID: ${spec.id} - ${spec.application.substring(0, 30)}...`
      )

      const result = await translator.translateText(spec.application, 'en', deeplTargetLang) as deepl.TextResult;

      // 4. Save to spec_translations
      const { error: upsertError } = await supabase
        .from('spec_translations')
        .upsert(
          {
            spec_id: spec.id,
            locale: targetLocale,
            application: result.text,
            updated_at: new Date().toISOString()
          },
          { onConflict: 'spec_id, locale' }
        )

      if (upsertError) throw upsertError

      await new Promise(resolve => setTimeout(resolve, 100))
    } catch (err) {
      console.error(`❌ Failed on spec ${spec.id}:`, err)
    }
  }

  console.log(`✅ Finished spec translations for ${targetLocale}`)
}

run()
