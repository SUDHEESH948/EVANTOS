import Image from 'next/image';
import PlaceholderNote from '@/components/ui/PlaceholderNote';

export default function About() {
  return <section className="section" id="about"><div className="wrap intro-row">
    <div className="about-image"><Image src="/images/photo-1555244162-803834f70033.jpg" alt="A catered table ready for guests to gather" fill sizes="(max-width: 680px) 100vw, 40vw" className="image"/><PlaceholderNote/></div>
    <div className="about-copy"><span className="eyebrow">Karinganad · Koppam</span><h2 className="section-title">One team for your whole event.</h2><p className="copy">We are EVANTOS, caterers and event planners based in Karinganad, Koppam. We help families and businesses across Kerala organise weddings, receptions, private parties and corporate gatherings.</p><p className="copy">Start with a date, a venue and a guest count. We can plan the full day or help with individual services, from a banana-leaf feast to stage lighting for an evening performance.</p><div className="signature">With warmth, EVANTOS</div></div>
  </div></section>;
}
