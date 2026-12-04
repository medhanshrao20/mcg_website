'use client';
import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import Script from 'next/script';
import {contactSchema} from '@/lib/contact-schema';
type Locale='en'|'te'|'hi';
type ContactValues={name:string;email:string;mobile:string;organisation?:string;country?:string;preferredLanguage:Locale;area?:string;message:string;consent:'on'|true;website?:string;'cf-turnstile-response'?:string};
declare global {interface Window {turnstile?:{render:(selector:string,options:{sitekey:string;callback:(token:string)=>void;['expired-callback']?:()=>void})=>void}}}
export function ContactForm({locale,initialArea}:{locale:string;initialArea?:string}){
 const lang=locale as Locale;const t=useTranslations('form');const [status,setStatus]=useState('');const [captcha,setCaptcha]=useState('');const siteKey=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
 const {register,handleSubmit,setValue,formState:{isSubmitting}}=useForm<ContactValues>({defaultValues:{name:'',email:'',mobile:'+91 ',organisation:'',country:'India',preferredLanguage:lang,area:initialArea||'',message:'',website:'','cf-turnstile-response':''}});
 function renderCaptcha(){const node=document.getElementById('turnstile-widget');if(node&&window.turnstile&&siteKey&&!node.hasChildNodes())window.turnstile.render('#turnstile-widget',{sitekey:siteKey,callback:token=>{setCaptcha(token);setValue('cf-turnstile-response',token)},'expired-callback':()=>{setCaptcha('');setValue('cf-turnstile-response','')}})}
 async function submit(values:ContactValues){setStatus('');const parsed=contactSchema.safeParse({...values,locale:lang,'cf-turnstile-response':captcha});if(!parsed.success){const field=parsed.error.issues[0]?.path[0];setStatus(field==='email'?t('emailError'):field==='mobile'?t('phoneError'):field==='message'?t('messageError'):field==='consent'?t('consentError'):t('required'));return;}if(siteKey&&!captcha){setStatus(t('failure'));return;}try{const res=await fetch('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(parsed.data)});const json=await res.json();if(!res.ok)throw new Error(json.error||'failed');window.location.assign(`/${locale}/contact/thank-you`)}catch{setStatus(t('failure'))}}
 return <form onSubmit={handleSubmit(submit)} noValidate><div className="form-grid">
  <label className="field">{t('name')} *<input autoComplete="name" required minLength={2} maxLength={120} {...register('name')}/></label>
  <label className="field">{t('email')} *<input type="email" autoComplete="email" required maxLength={254} {...register('email')}/></label>
  <label className="field">{t('mobile')} *<input type="tel" autoComplete="tel" required minLength={10} maxLength={20} {...register('mobile')}/></label>
  <label className="field">{t('organisation')}<input autoComplete="organization" maxLength={160} {...register('organisation')}/></label>
  <label className="field">{t('country')}<input maxLength={100} {...register('country')}/></label>
  <label className="field">{t('language')}<select {...register('preferredLanguage')}><option value="en">English</option><option value="te">తెలుగు</option><option value="hi">हिन्दी</option></select></label>
  <label className="field">{t('area')}<select {...register('area')}><option value="">—</option>{(t.raw('areas') as string[]).map((a,i)=><option key={i} value={i}>{a}</option>)}</select></label>
  <label className="field" style={{gridColumn:'1 / -1'}}>{t('message')} *<textarea required minLength={20} maxLength={2000} {...register('message')}/></label>
 </div><div aria-hidden="true" style={{position:'absolute',left:'-10000px',width:1,height:1,overflow:'hidden'}}><label>Leave this field empty<input tabIndex={-1} autoComplete="off" {...register('website')}/></label></div>
 <label className="field" style={{display:'flex',alignItems:'flex-start',gap:10}}><input type="checkbox" value="on" required style={{width:20,height:20,marginTop:5}} {...register('consent')}/><span>{t('consent')} <a href={`/${locale}/privacy`}>({locale==='te'?'గోప్యతా విధానం':locale==='hi'?'गोपनीयता नीति':'Privacy Policy'})</a></span></label>
 {siteKey&&<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderCaptcha}/><div className="field"><div id="turnstile-widget"/><input type="hidden" {...register('cf-turnstile-response')}/></div></>}
 <button className="button" disabled={isSubmitting}>{isSubmitting?t('sending'):t('send')}</button><p className="status" aria-live="polite">{status}</p>
 </form>
}
