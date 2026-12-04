import {readFile} from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
async function json(file){return JSON.parse((await readFile(path.join(root,file),'utf8')).replace(/^\/\/[^\n]*\n/,''));}
function flatten(value,prefix='',out={}){for(const [key,item] of Object.entries(value)){const name=prefix?`${prefix}.${key}`:key;if(item&&typeof item==='object'&&!Array.isArray(item))flatten(item,name,out);else out[name]=item;}return out;}
const en=flatten(await json('messages/en.json'));let failed=false;
for(const locale of ['te','hi']){const translated=flatten(await json(`messages/${locale}.json`));for(const key of Object.keys(en)){if(!(key in translated)){console.error(`${locale}: missing key ${key}`);failed=true;continue;}const english=en[key],value=translated[key];if(typeof english==='string'&&typeof value==='string'&&english.trim().split(/\s+/).length>3&&value===english){console.error(`${locale}: untranslated value at ${key}`);failed=true;}}}
for(const locale of ['en','te','hi']){const obj=await json(`content/${locale}/sections.json`);if(!Array.isArray(obj.faq)||obj.faq.length<3)throw new Error(`${locale}: expected factual FAQs`);const faq=await json(`content/${locale}/faq.json`);for(const group of ['general','political','counselling'])if(!Array.isArray(faq[group])||faq[group].length<3)throw new Error(`${locale}: missing ${group} FAQs`);}
if(failed)process.exit(1);console.log('i18n key coverage and translation differences passed for en, te, hi.');
