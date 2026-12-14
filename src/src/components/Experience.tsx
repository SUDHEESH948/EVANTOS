'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowRight, MapPin, Menu as MenuIcon, Phone, Utensils, X } from 'lucide-react';

const phonePrimary = '919074642713';
const phoneSecondary = '919447242713';
const image = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const photos = {
  hero: image('photo-1519167758481-83f550bb49b3', 1500),
  about: image('photo-1555244162-803834f70033'),
  services: [image('photo-1511795409834-ef04bbd61622'), image('photo-1547592180-85f173990554'), image('photo-1519225421980-715cb0215aed'), image('photo-1517248135467-4c7edcad34c4'), image('photo-1519671482749-fd09be7ccebf'), image('photo-1555939594-58d7cb561ad1'), image('photo-1464366400600-7168b8af9bc3'), image('photo-1519167758481-83f550bb49b3')],
};
const menuOptions = [
  { name: 'Traditional Kerala Feast', short: 'Kerala Feast', title: 'A generous Kerala table', description: 'A celebratory spread rooted in local produce, seasonal flavours and the warm ritual of sharing a sadya.', dishes: ['Banana leaf service', 'Seasonal avial & thoran', 'Sambar, rasam & olan', 'Payasam selection'], photo: image('photo-1547592180-85f173990554') },
  { name: 'Wedding & Reception', short: 'Wedding', title: 'Made for a gathering', description: 'Thoughtful menus and considered service for wedding mornings, receptions and every gathering in between.', dishes: ['Welcome refreshments', 'Kerala and global mains', 'Freshly prepared accompaniments', 'Dessert table'], photo: image('photo-1511795409834-ef04bbd61622') },
  { name: 'Corporate Dining', short: 'Corporate', title: 'A polished pause in the day', description: 'Balanced, dependable dining for meetings, team celebrations and larger company occasions.', dishes: ['Working lunch selections', 'Buffet and plated service', 'Tea-time refreshments', 'Vegetarian options'], photo: image('photo-1517248135467-4c7edcad34c4') },
  { name: 'Private Celebrations', short: 'Private', title: 'Your table, your way', description: 'Personal menus for birthdays, family milestones and intimate celebrations at home or at a venue.', dishes: ['Small gathering menus', 'Family-style service', 'Custom regional favourites', 'Desserts to share'], photo: image('photo-1555244162-803834f70033') },
  { name: 'Live Food Counters', short: 'Live counters', title: 'Fresh from the counter', description: 'Engaging live stations prepared on site, bringing aroma, conversation and a little theatre to your event.', dishes: ['Dosa and appam station', 'Chaat selections', 'Grill and tandoor', 'Fresh dessert counter'], photo: image('photo-1555939594-58d7cb561ad1') },
];
const services = [
  ['Wedding Catering', 'A considered menu and warm, attentive hospitality for the day you will remember.', photos.services[0]],
  ['Traditional Kerala Sadya', 'A generous banana-leaf feast, prepared with care and served with tradition.', photos.services[1]],
  ['Reception Catering', 'Beautifully paced dining for evenings filled with family and friends.', photos.services[2]],
  ['Corporate Events', 'Reliable, well-presented food for meetings, launches and team gatherings.', photos.services[3]],
  ['Private Celebrations', 'Personal menus for birthdays, anniversaries and occasions at home.', photos.services[4]],
  ['Live Food Counters', 'Freshly prepared stations that bring the kitchen into the celebration.', photos.services[5]],
  ['Stage & Event Decoration', 'Thoughtful visual details to make your venue feel distinctly yours.', photos.services[6]],
  ['Complete Event Planning', 'Coordination from the first conversation through the final farewell.', photos.services[7]],
];
const galleryItems = [
  { category: 'Weddings', src: image('photo-1511795409834-ef04bbd61622'), alt: 'Wedding table setting with soft natural light' },
  { category: 'Catering', src: image('photo-1547592180-85f173990554'), alt: 'Colourful dishes arranged for a shared meal' },
  { category: 'Decorations', src: image('photo-1519225421980-715cb0215aed'), alt: 'Wedding reception table and floral details' },
  { category: 'Corporate Events', src: image('photo-1517248135467-4c7edcad34c4'), alt: 'Elegant dining room prepared for a gathering' },
  { category: 'Private Events', src: image('photo-1555244162-803834f70033'), alt: 'Shared celebration meal on a long table' },
  { category: 'Weddings', src: image('photo-1464366400600-7168b8af9bc3'), alt: 'Wedding reception with flowers and candlelight' },
  { category: 'Catering', src: image('photo-1555939594-58d7cb561ad1'), alt: 'Fresh food prepared for a catered event' },
];
const filters = ['All', 'Weddings', 'Catering', 'Decorations', 'Corporate Events', 'Private Events'];
const waLink = (message: string) => `https://wa.me/${phonePrimary}?text=${encodeURIComponent(message)}`;

export default function Experience() {
  const [menuIndex, setMenuIndex] = useState(0);
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [error, setError] = useState('');
  const activeMenu = menuOptions[menuIndex];
  const visibleGallery = galleryItems.map((item, originalIndex) => ({ ...item, originalIndex })).filter(item => filter === 'All' || item.category === filter);

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const required = ['name', 'phone', 'eventType', 'eventDate', 'location', 'guests'];
    if (required.some(key => !String(data.get(key) ?? '').trim())) { setError('Please complete all required fields before continuing.'); return; }
    const message = [
      'Hello EVANTOS, I would like to enquire about an event.', '',
      `Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Event type: ${data.get('eventType')}`,
      `Event date: ${data.get('eventDate')}`, `Event location: ${data.get('location')}`, `Expected guests: ${data.get('guests')}`,
      `Additional requirements: ${String(data.get('requirements') || 'None shared')}`,
    ].join('\n');
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setError('');
  }

  return <>
    <header className="nav"><div className="wrap nav-inner">
      <a className="brand" href="#home" aria-label="Evantos home"><span className="brand-mark">E</span><span><span className="brand-name">EVANTOS</span><span className="brand-sub">CATERERS & EVENT PLANNERS</span></span></a>
      <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation" onClick={() => setMobileOpen(false)}>
        {[['Home','#home'],['About','#about'],['Services','#services'],['Menus','#menus'],['Gallery','#gallery'],['Contact','#contact']].map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        <a className="button nav-cta" href="#inquiry">Book an Event <ArrowRight size={14}/></a>
      </nav>
      <a className="button nav-cta" href="#inquiry">Book an Event <ArrowRight size={14}/></a>
      <button className="mobile-menu" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <MenuIcon/>}</button>
    </div></header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><span className="eyebrow">Catering & event experiences</span><h1>Beautiful celebrations.<br/><em>Unforgettable</em> flavours.</h1>
          <p className="hero-description">Thoughtful food, gracious hospitality and considered details for gatherings that bring people closer.</p>
          <div className="hero-actions"><a className="button" href="#inquiry">Request a Quote <ArrowRight size={15}/></a><a className="button button-outline" href="#services">Explore Our Services <ArrowDownRight size={15}/></a></div>
          <span className="location"><MapPin size={14}/> Koppam, Pattambi, Kerala</span></div>
        <div className="hero-visual"><div className="hero-image-frame"><Image src={photos.hero} alt="Wedding dining tables styled for an elegant celebration" fill priority sizes="(max-width: 680px) 100vw, 50vw" className="image"/><span className="placeholder-note">Editorial stock image · replace with EVANTOS photo</span></div><span className="hero-caption">Gather beautifully.</span></div>
      </section>

      <section className="section" id="about"><div className="wrap intro-row">
        <div className="about-image"><Image src={photos.about} alt="A catered table ready for guests to gather" fill sizes="(max-width: 680px) 100vw, 40vw" className="image"/><span className="placeholder-note">Editorial stock image · replace with EVANTOS photo</span></div>
        <div className="about-copy"><span className="eyebrow">A little about us</span><h2 className="section-title">Every occasion deserves something extraordinary.</h2><p className="copy">At EVANTOS, we believe the best celebrations are felt in the details: a table set with care, food that brings back a memory, and a team that makes everyone feel welcome.</p><p className="copy">From a traditional Kerala sadya to a thoughtfully planned wedding reception, we bring catering, hospitality and event coordination together so you can be present for the moments that matter.</p><div className="signature">With warmth, EVANTOS</div></div>
      </div></section>

      <section className="section services" id="services"><div className="wrap"><div className="services-top"><div><span className="eyebrow">What we bring to the table</span><h2 className="section-title">Made for your kind of gathering.</h2></div><a className="button button-outline" href="#inquiry">Discuss your event <ArrowRight size={14}/></a></div>
        <div className="services-grid">{services.map(([title, desc, src], i) => <article className="service-tile" key={title}><Image src={src as string} alt={`${title} event catering`} fill sizes="(max-width: 680px) 50vw, 30vw" className="image"/><span className="service-num">0{i+1} / 08</span><div className="service-label"><h3>{title}</h3><p>{desc}</p></div><span className="placeholder-note">Stock image</span></article>)}</div>
      </div></section>

      <section className="section menu-section" id="menus"><div className="wrap menu-layout">
        <div className="menu-photo"><Image key={activeMenu.photo} src={activeMenu.photo} alt={`${activeMenu.name} dining experience`} fill sizes="(max-width: 680px) 100vw, 40vw" className="image"/><span className="placeholder-note">Editorial stock image · sample menu</span></div>
        <div className="menu-content"><span className="eyebrow">Menus & dining experiences</span><h2 className="section-title">A menu with a sense of place.</h2><p className="copy">Every gathering is different. Explore a few starting points and tell us what feels right for yours.</p>
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">{menuOptions.map((item, i) => <button key={item.name} className="menu-tab" role="tab" aria-selected={menuIndex === i} onClick={() => setMenuIndex(i)}>{item.short}</button>)}</div>
          <div className="menu-detail" role="tabpanel" aria-live="polite"><h3>{activeMenu.title}</h3><p className="copy">{activeMenu.description}</p><div className="dish-list">{activeMenu.dishes.map(dish => <span className="dish" key={dish}>{dish}</span>)}</div></div>
          <a className="button menu-action" href={waLink(`Hello EVANTOS, I would like to enquire about the ${activeMenu.name} menu.`)} target="_blank" rel="noreferrer">Enquire About This Menu <ArrowRight size={14}/></a>
        </div>
      </div></section>

      <section className="section gallery" id="gallery"><div className="wrap"><div className="gallery-head"><div><span className="eyebrow">A few moments, thoughtfully gathered</span><h2 className="section-title">The feeling of a full room.</h2></div></div>
        <div className="filters" role="group" aria-label="Filter gallery by category">{filters.map(item => <button key={item} className="filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="gallery-grid" style={{marginTop:20}}>{visibleGallery.map(item => <button className="gallery-item" key={item.originalIndex} onClick={() => setLightbox(item.originalIndex)} aria-label={`View ${item.category} photograph`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 680px) 50vw, 25vw" className="image"/><span className="gallery-tag">{item.category} · stock</span></button>)}</div>
      </div></section>

      <section className="inquiry" id="inquiry"><div className="wrap inquiry-grid">
        <div><span className="eyebrow">Let’s start with a conversation</span><h2 className="section-title">Tell us what you’re celebrating.</h2><p className="copy">Share a few details and we’ll help you think through the food, setting and flow of your event. Your inquiry opens in WhatsApp for you to review and send.</p><div className="inquiry-contact"><a href={`tel:+${phonePrimary}`}><Phone size={15}/> +91 9074 642 713</a><a href={`tel:+${phoneSecondary}`}><Phone size={15}/> +91 9447 242 713</a><span><MapPin size={15}/> Koppam, Pattambi, Kerala</span></div></div>
        <form className="inquiry-form" onSubmit={submitInquiry}>
          <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" autoComplete="name" required placeholder="Your name"/></div>
          <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() -]{7,}" placeholder="Your number"/></div>
          <div className="field"><label htmlFor="eventType">Event type *</label><select id="eventType" name="eventType" required defaultValue=""><option value="" disabled>Select event</option>{['Wedding','Traditional Kerala Sadya','Reception','Corporate event','Private celebration','Other'].map(v=><option key={v}>{v}</option>)}</select></div>
          <div className="field"><label htmlFor="eventDate">Event date *</label><input id="eventDate" name="eventDate" type="date" required/></div>
          <div className="field"><label htmlFor="location">Event location *</label><input id="location" name="location" required placeholder="Town or venue"/></div>
          <div className="field"><label htmlFor="guests">Expected guest count *</label><input id="guests" name="guests" type="number" min="1" required placeholder="Approximate number"/></div>
          <div className="field full"><label htmlFor="requirements">Additional requirements</label><textarea id="requirements" name="requirements" placeholder="Tell us anything else that would help us understand your plans."/></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button form-submit" type="submit">Send Inquiry via WhatsApp <ArrowRight size={15}/></button>
        </form>
      </div></section>

      <section className="contact" id="contact"><div className="wrap contact-grid">
        <div><h2>EVANTOS</h2><div className="contact-title">Caterers & Event Planners</div><p className="contact-text">Koppam, Pattambi<br/>Kerala, India</p></div>
        <div><div className="contact-title">Speak with us</div><div className="contact-links"><a href={`tel:+${phonePrimary}`}>+91 9074 642 713</a><a href={`tel:+${phoneSecondary}`}>+91 9447 242 713</a><a href={waLink('Hello EVANTOS, I would like to enquire about catering and event planning.')} target="_blank" rel="noreferrer">WhatsApp inquiry <ArrowRight size={13}/></a></div></div>
        <div><div className="contact-title">Find your way</div><div className="contact-links">{[['Home','#home'],['About','#about'],['Services','#services'],['Menus','#menus'],['Gallery','#gallery'],['Contact','#contact']].map(([name, href])=><a href={href} key={href}>{name}</a>)}</div></div>
      </div></section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} EVANTOS. All rights reserved.</span><span>Made for meaningful gatherings in Kerala.</span></div></footer>
    <div className="mobile-bar"><a href={`tel:+${phonePrimary}`}><Phone size={15}/> Call</a><a href={waLink('Hello EVANTOS, I would like to enquire about an event.')} target="_blank" rel="noreferrer"><Utensils size={15}/> WhatsApp</a></div>
    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${galleryItems[lightbox].category} gallery image`} onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><X size={26}/></button><Image src={galleryItems[lightbox].src} alt={galleryItems[lightbox].alt} width={1600} height={1100} onClick={e => e.stopPropagation()}/><span className="lightbox-caption">{galleryItems[lightbox].category} · editorial stock image</span></div>}
  </>;
}
