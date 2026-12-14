'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, Menu as MenuIcon, X } from 'lucide-react';
import Brand from '@/components/ui/Brand';

const links = [['Home','home'],['About','about'],['Services','services'],['Menus','menus'],['Gallery','gallery'],['Contact','contact']];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, .15, .4, .7] });
    links.forEach(([, id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  return <header className="nav"><div className="wrap nav-inner">
    <a className="brand" href="#home" aria-label="Evantos home" onClick={() => setOpen(false)}><Brand/></a>
    <nav id="main-navigation" className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">{links.map(([name, id]) => <a key={id} href={`#${id}`} data-active={active === id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>)}</nav>
    <a className="button nav-cta" href="#inquiry">Plan an Event <ArrowRight size={14}/></a>
    <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <MenuIcon/>}</button>
  </div></header>;
}
