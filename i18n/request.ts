import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
export default getRequestConfig(async ({requestLocale}) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const raw=await readFile(join(process.cwd(),'messages',`${locale}.json`),'utf8');
  return {locale, messages: JSON.parse(raw.replace(/^\/\/[^\n]*\n/,''))};
});
