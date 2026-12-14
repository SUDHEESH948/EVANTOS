import Image from 'next/image';
import PlaceholderNote from '@/components/ui/PlaceholderNote';

export default function About() {
  return <section className="section" id="about"><div className="wrap intro-row">
    <div className="about-image"><Image src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=82" alt="A catered table ready for guests to gather" fill sizes="(max-width: 680px) 100vw, 40vw" className="image"/><PlaceholderNote/></div>
    <div className="about-copy"><span className="eyebrow">A little about us</span><h2 className="section-title">Every occasion deserves something extraordinary.</h2><p className="copy">At EVANTOS, we believe the best celebrations are felt in the details: a table set with care, food that brings back a memory, and a team that makes everyone feel welcome.</p><p className="copy">From a traditional Kerala sadya to a thoughtfully planned wedding reception, we bring catering, hospitality and event coordination together so you can be present for the moments that matter.</p><div className="signature">With warmth, EVANTOS</div></div>
  </div></section>;
}
