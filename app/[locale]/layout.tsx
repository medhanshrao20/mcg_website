import '../globals.css';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Inter,Playfair_Display,Noto_Sans_Telugu,Noto_Serif_Telugu,Noto_Sans_Devanagari,Noto_Serif_Devanagari} from 'next/font/google';
import {routing} from '@/i18n/routing';
import {site} from '@/config/site';
import {Shell} from '@/components/Shell';
const inter=Inter({subsets:['latin'],variable:'--font-inter',display:'swap'});const playfair=Playfair_Display({subsets:['latin'],variable:'--font-playfair',display:'swap'});
const notoTelugu=Noto_Sans_Telugu({subsets:['telugu'],variable:'--font-noto-sans-telugu',display:'swap'});const serifTelugu=Noto_Serif_Telugu({subsets:['telugu'],variable:'--font-noto-serif-telugu',display:'swap'});
const notoDevanagari=Noto_Sans_Devanagari({subsets:['devanagari'],variable:'--font-noto-sans-devanagari',display:'swap'});const serifDevanagari=Noto_Serif_Devanagari({subsets:['devanagari'],variable:'--font-noto-serif-devanagari',display:'swap'});
export function generateStaticParams(){return routing.locales.map(locale=>({locale}));}
export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
 const {locale}=await params;if(!routing.locales.includes(locale as 'en'|'te'|'hi'))notFound();setRequestLocale(locale);const messages=await getMessages();
 const fontClass=locale==='te'?`${notoTelugu.variable} ${serifTelugu.variable}`:locale==='hi'?`${notoDevanagari.variable} ${serifDevanagari.variable}`:`${inter.variable} ${playfair.variable}`;
 return <html lang={locale} dir="ltr"><body className={fontClass}><NextIntlClientProvider messages={messages}><a className="skip" href="#main">{messages.common.skip}</a><Shell locale={locale} phone={site.phone} phoneLink={site.phoneLink} email={site.mcg.email!} whatsappLink={site.whatsappLink}>{children}</Shell></NextIntlClientProvider></body></html>
}
