import type {MetadataRoute} from 'next';
import {site} from '@/config/site';
const paths=['','director','about-mcg','gallery','political','political/advisory','political/election-strategy','political/political-psychology','counselling','counselling/services','counselling/consultation','book','insights','media','contact','faq','privacy','terms','disclaimer','sitemap'];
export default function sitemap():MetadataRoute.Sitemap{if(!site.siteUrl)return [];const root=site.siteUrl.replace(/\/$/,'');return ['en','te','hi'].flatMap(locale=>paths.map(path=>({url:`${root}/${locale}${path?`/${path}`:''}`,alternates:{languages:{en:`${root}/en${path?`/${path}`:''}`,te:`${root}/te${path?`/${path}`:''}`,hi:`${root}/hi${path?`/${path}`:''}`}},changeFrequency:'monthly' as const,priority:path===''?1:.7})));}
