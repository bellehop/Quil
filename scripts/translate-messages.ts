import * as deepl from 'deepl-node';
import fs from 'fs/promises';
import path from 'path';
import dotenv from 'dotenv';
import pLimit from 'p-limit';

dotenv.config({ path: '.env.local' });

const translator = new deepl.Translator(process.env.DEEPL_API_KEY!);
const limit = pLimit(5);

const targetLocales = [
  'ar', 'bn', 'cs', 'de', 'es', 'et', 'fa', 'fi', 'fr', 'hi', 'hu', 'id',
  'it', 'ja', 'ko', 'ml', 'ms', 'ne', 'nl', 'no', 'pl', 'pt', 'ru', 'sr',
  'sv', 'ta', 'th', 'tl', 'tr', 'ur', 'vi', 'yue', 'zh'
];

const localeToDeepL: Record<string, deepl.TargetLanguageCode> = {
  ar: 'ar', cs: 'cs', de: 'de', es: 'es', et: 'et', fi: 'fi', fr: 'fr',
  hu: 'hu', id: 'id', it: 'it', ja: 'ja', ko: 'ko', nl: 'nl', no: 'nb',
  pl: 'pl', pt: 'pt-PT', ru: 'ru', sv: 'sv', tr: 'tr', vi: 'vi', zh: 'zh',
};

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

/**
 * PROTECT ICU SYNTAX: Wraps variables and syntax keywords in <intl> tags
 * so DeepL ignores them.
 */
function protectIcu(text: string): string {
  // 1. Protect simple variables like {count} or {userName}
  text = text.replace(/\{([a-zA-Z0-9_.]+)\}/g, '<intl>{$1}</intl>');

  // 2. Protect complex blocks like plurals and selects
  let prev = '';
  while (prev !== text) {
    prev = text;
    text = text.replace(/\{([^{}]*)\}/g, (match, inner) => {
      let newInner = inner;
      
      // Protect the variable before the first comma (e.g. "count" in "count, plural")
      newInner = newInner.replace(/^\s*([a-zA-Z0-9_]+)\s*,/, '<intl>$1</intl>,');
      
      // Protect type keywords
      const types = ['plural', 'select', 'selectordinal'];
      for (const t of types) {
        newInner = newInner.replace(new RegExp(`\\b${t}\\b`, 'g'), `<intl>${t}</intl>`);
      }
      
      // Protect standard clause keywords (e.g. "one", "other") when followed by {
      const clauses = ['zero', 'one', 'two', 'few', 'many', 'other', 'male', 'female', 'true', 'false'];
      for (const c of clauses) {
        newInner = newInner.replace(new RegExp(`\\b${c}\\b(?=\\s*\\{)`, 'g'), `<intl>${c}</intl>`);
      }
      
      // Protect =N patterns before { (e.g. "=1 {")
      newInner = newInner.replace(/(=\d+)(\s*\{)/g, '<intl>$1</intl>$2');
      
      return `{${newInner}}`;
    });
  }
  return text;
}

/**
 * UNPROTECT ICU SYNTAX: Removes the temporary <intl> tags after translation
 */
function unprotectIcu(text: string): string {
  return text.replaceAll('<intl>', '').replaceAll('</intl>', '');
}

async function translateObject(obj: any, targetLocale: string): Promise<any> {
  const deepLCode = localeToDeepL[targetLocale];
  if (!deepLCode) {
    console.warn(`Unsupported locale ${targetLocale}, keeping English`);
    return obj;
  }

  const result: any = {};
  const stringValues: string[] = [];
  const stringKeys: string[] = [];

  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      stringKeys.push(key);
      // PROTECT THE STRING BEFORE SENDING TO DEEPL
      stringValues.push(protectIcu(obj[key]));
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      result[key] = await translateObject(obj[key], targetLocale);
    } else {
      result[key] = obj[key];
    }
  }

  if (stringValues.length > 0) {
    const translations = await limit(() =>
      withRetry(() => translator.translateText(stringValues, 'en', deepLCode, {
        tagHandling: 'xml',       // REQUIRED: Tells DeepL to parse XML tags
        ignoreTags: ['intl']      // REQUIRED: Tells DeepL NOT to translate inside <intl>
      }))
    ) as deepl.TextResult[];

    for (let i = 0; i < stringKeys.length; i++) {
      // UNPROTECT THE STRING AFTER TRANSLATION
      result[stringKeys[i]] = unprotectIcu(translations[i].text);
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
