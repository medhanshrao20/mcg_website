'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import type {GallerySlide} from '@/config/galleryCollections';

export function GalleryCarousel({slides,photoLabel,previousLabel,nextLabel}:{slides:readonly GallerySlide[];photoLabel:string;previousLabel:string;nextLabel:string}){
  const [active,setActive]=useState(0);
  const [pending,setPending]=useState<number|null>(null);
  const [direction,setDirection]=useState(1);
  const [sliding,setSliding]=useState(false);

  useEffect(()=>{
    if(slides.length<2||pending!==null)return;
    const timer=window.setTimeout(()=>{
      setDirection(1);
      setPending((active+1)%slides.length);
    },5000);
    return()=>window.clearTimeout(timer);
  },[active,pending,slides.length]);

  useEffect(()=>{
    if(!sliding||pending===null)return;
    const timer=window.setTimeout(()=>{
      setActive(pending);
      setPending(null);
      setSliding(false);
    },680);
    return()=>window.clearTimeout(timer);
  },[pending,sliding]);

  if(!slides.length)return null;
  const slide=slides[active];
  const nextSlide=slides[(active+1)%slides.length];
  const sizes='(max-width: 800px) 100vw, 1100px';

  function choose(index:number,stepDirection?:number){
    if(index===active||pending!==null)return;
    setDirection(stepDirection??(index>active?1:-1));
    setPending(index);
  }

  function beginSlide(){
    window.requestAnimationFrame(()=>setSliding(true));
  }

  return <div className="gallery-carousel">
    <div className="gallery-carousel-frame">
      {slides.length>1&&<>
        <button type="button" className="gallery-carousel-arrow is-previous" aria-label={`${previousLabel} ${photoLabel}`} disabled={pending!==null} onClick={()=>choose((active-1+slides.length)%slides.length,-1)}>‹</button>
        <button type="button" className="gallery-carousel-arrow is-next" aria-label={`${nextLabel} ${photoLabel}`} disabled={pending!==null} onClick={()=>choose((active+1)%slides.length,1)}>›</button>
      </>}
      <div key={slide.src} className="gallery-slide-layer" style={{transform:sliding?`translateX(${-direction*100}%)`:'translateX(0)'}}>
        <Image src={slide.src} fill priority={active===0} sizes={sizes} alt={slide.alt}/>
      </div>
      {pending!==null&&<div key={slides[pending].src} className="gallery-slide-layer" style={{transform:sliding?'translateX(0)':`translateX(${direction*100}%)`}}>
        <Image src={slides[pending].src} fill sizes={sizes} alt={slides[pending].alt} onLoad={beginSlide}/>
      </div>}
      {slides.length>1&&<Image className="gallery-preload" src={nextSlide.src} width={nextSlide.width} height={nextSlide.height} sizes={sizes} alt="" aria-hidden="true" loading="eager"/>}
    </div>
    <div className="gallery-carousel-dots" role="group" aria-label={photoLabel}>
      {slides.map((item,index)=><button key={item.src} type="button" className={`gallery-carousel-dot${index===active?' is-active':''}`} aria-label={`${photoLabel} ${index+1}`} aria-pressed={index===active} disabled={pending!==null} onClick={()=>choose(index)}/>)}
    </div>
    <p className="gallery-carousel-count">{active+1} / {slides.length}</p>
  </div>;
}
