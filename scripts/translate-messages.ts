import * as deepl from 'deepl-node';
import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';
import pLimit from 'p-limit';

dotenv.config({ path: '.env.local' });

// Use Translator (not DeepLClient) – consistent with earlier working scripts
const translator = new deepl.Translator(process.env.DEEPL_API_KEY!);
const limit = pLimit(5); // max 5 concurrent requests

// List of all your non‑English locales (from `ls messages/ | grep -v en.json`)
const targetLocales = [
  'ar', 'bn', 'cs', 'de', 'es', 'et', 'fa', 'fi', 'fr', 'hi', 'hu', 'id',
  'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl', 'no', 'pl', 'pt', 'ru', 'sr',
  'sv', 'ta', 'th', 'tl', 'tr', 'ur', 'vi', 'yue', 'zh'
];

// DeepL target language codes – lowercase as required by the type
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
  no: 'nb',                // Norwegian Bokmål
  pl: 'pl',
  pt: 'pt-PT',             // or 'pt-BR' if you prefer Brazilian
  ru: 'ru',
  sv: 'sv',
  tr: 'tr',
  vi: 'vi',
  zh: 'zh',                // simplified Chinese
  // For unsupported locales, we'll fall back to English
};

// Helper: retry a promise with exponential backoff
async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      const delay = 2 ** i * 1000;
      console.log(`Retry ${i + 1} after ${delay}ms`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw new Error('Unreachable');
}

// Recursively translate an object, batching strings where possible
async function translateObject(obj: any, targetLocale: string): Promise<any> {
  const deepLCode = localeToDeepL[targetLocale];
  if (!deepLCode) {
    console.warn(`Unsupported locale ${targetLocale}, keeping English`);
    return obj; // fallback to original (English)
  }

  const result: any = {};
  const stringValues: string[] = [];
  const stringKeys: string[] = [];

  // First pass: collect all string values for batching
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      stringKeys.push(key);
      stringValues.push(obj[key]);
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      // Recursively translate nested objects
      result[key] = await translateObject(obj[key], targetLocale);
    } else {
      result[key] = obj[key];
    }
  }

  // Batch translate all collected strings
  if (stringValues.length > 0) {
    const translations = await limit(() =>
      withRetry(() => translator.translateText(stringValues, 'en', deepLCode))
    ) as deepl.TextResult[]; // Ensure TypeScript knows it's an array

    // Map back to keys
    for (let i = 0; i < stringKeys.length; i++) {
      result[stringKeys[i]] = translations[i].text;
    }
  }

  return result;
}

async function main() {
  const sourcePath = path.join(process.cwd(), 'messages/en.json');
  const sourceContent = await fs.readFile(sourcePath, 'utf-8');
  const sourceJson = JSON.parse(sourceContent);

  for (const locale of targetLocales) {
    console.log(`Translating to ${locale}...`);
    const translated = await translateObject(sourceJson, locale);
    const outputPath = path.join(process.cwd(), `messages/${locale}.json`);
    await fs.writeFile(outputPath, JSON.stringify(translated, null, 2), 'utf-8');
    console.log(`Saved ${locale}.json`);
  }
}

main().catch(console.error);