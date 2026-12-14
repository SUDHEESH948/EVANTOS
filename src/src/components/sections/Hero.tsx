import Image from 'next/image';
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import PlaceholderNote from '@/components/ui/PlaceholderNote';

export default function Hero() {
  return <section className="hero" id="home">
    <div className="hero-copy"><span className="eyebrow">Catering & event experiences</span><h1>Beautiful celebrations.<br/><em>Unforgettable</em> flavours.</h1>
      <p className="hero-description">Thoughtful food, gracious hospitality and considered details for gatherings that bring people closer.</p>
      <div className="hero-actions"><a className="button" href="#inquiry">Request a Quote <ArrowRight size={15}/></a><a className="button button-outline" href="#services">Explore Our Services <ArrowDownRight size={15}/></a></div>
      <span className="location"><MapPin size={14}/> Koppam, Pattambi, Kerala</span></div>
    <div className="hero-visual"><div className="hero-image-frame"><Image src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1500&q=82" alt="Wedding dining tables styled for an elegant celebration" fill priority sizes="(max-width: 680px) 100vw, 50vw" className="image"/><PlaceholderNote/></div><span className="hero-caption">Gather beautifully.</span></div>
  </section>;
}
