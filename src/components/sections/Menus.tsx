'use client';
import Image from 'next/image';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { menus } from '@/data/menus';
import { whatsappLink } from '@/lib/whatsapp';
import PlaceholderNote from '@/components/ui/PlaceholderNote';

export default function Menus() {
  const [selected, setSelected] = useState(0);
  const menu = menus[selected];
  return <section className="section menu-section" id="menus"><div className="wrap menu-layout">
    <div className="menu-photo"><Image key={menu.image} src={menu.image} alt={`${menu.name} dining experience`} fill sizes="(max-width: 680px) 100vw, 40vw" className="image"/><PlaceholderNote>Sample menu</PlaceholderNote></div>
    <div className="menu-content"><span className="eyebrow">Catering · Sample menus</span><h2 className="section-title">From sadya to live counters.</h2><p className="copy">Choose a menu to explore dishes and serving styles. Tell us about dietary needs when you enquire.</p>
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">{menus.map((item, i) => <button key={item.name} className="menu-tab" role="tab" aria-selected={selected === i} onClick={() => setSelected(i)}>{item.short}</button>)}</div>
      <div className="menu-detail" role="tabpanel" aria-live="polite"><h3>{menu.title}</h3><p className="copy">{menu.description}</p><div className="dish-list">{menu.dishes.map(dish => <span className="dish" key={dish}>{dish}</span>)}</div></div>
      <a className="button menu-action" href={whatsappLink(`Hello EVANTOS, I would like to enquire about the ${menu.name} menu.`)} target="_blank" rel="noreferrer">Enquire About This Menu <ArrowRight size={14}/></a>
    </div>
  </div></section>;
}
