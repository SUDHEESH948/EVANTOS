'use client';
import Image from 'next/image';
import { useState } from 'react';
import { X } from 'lucide-react';
import { galleryCategories, galleryItems } from '@/data/gallery';
import PlaceholderNote from '@/components/ui/PlaceholderNote';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const visible = galleryItems.map((item, index) => ({ ...item, index })).filter(item => filter === 'All' || item.category === filter);
  return <section className="section gallery" id="gallery"><div className="wrap"><div className="gallery-head"><div><span className="eyebrow">A few moments, thoughtfully gathered</span><h2 className="section-title">The feeling of a full room.</h2></div></div>
    <div className="filters" role="group" aria-label="Filter gallery by category">{galleryCategories.map(category => <button key={category} className="filter" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="gallery-grid" style={{marginTop:20}}>{visible.map(item => <button className="gallery-item" key={item.index} onClick={() => setLightbox(item.index)} aria-label={`View ${item.category} photograph`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 680px) 50vw, 25vw" className="image"/><span className="gallery-tag">{item.category} · stock</span></button>)}</div>
  </div>
  {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${galleryItems[lightbox].category} gallery image`} onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><X size={26}/></button><Image src={galleryItems[lightbox].image} alt={galleryItems[lightbox].alt} width={1600} height={1100} onClick={e => e.stopPropagation()}/><span className="lightbox-caption">{galleryItems[lightbox].category} · editorial stock image</span></div>}
  </section>;
}
