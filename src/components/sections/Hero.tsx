'use client';

import { useEffect, useState } from 'react';
import { services } from '@/data/services';
import Image from 'next/image';
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % services.length), 5000);
    return () => window.clearTimeout(timer);
  }, [playing, index]);

  return <section className="hero" id="home">
    {services.map((service, i) => (
      <Image key={service.title} src={service.image} alt="" fill priority={i === 0}
        sizes="100vw" className="hero-background" data-active={index === i}/>
    ))}
    <div className="hero-copy"><span className="eyebrow">EVANTOS · Caterers & Event Planners</span><h1>Your event.<br/><em>Our team.</em></h1>
      <p className="hero-description">From the flowers on your wedding car to the last serving of payasam, we plan and cater celebrations in Kerala.</p>
      <div className="hero-actions"><a className="button" href="#inquiry">Request a Quote <ArrowRight size={15}/></a><a className="button button-outline" href="#services">Explore Our Services <ArrowDownRight size={15}/></a></div>
      <span className="location"><MapPin size={14}/> Karinganad, Koppam, Kerala</span></div>
  </section>;
}
