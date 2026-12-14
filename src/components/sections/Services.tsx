import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';

export default function Services() {
  return <section className="section services" id="services"><div className="wrap"><div className="services-top"><div><span className="eyebrow">EVANTOS services</span><h2 className="section-title">Plan your celebration.</h2></div><a className="button button-outline" href="#inquiry">Discuss your event <ArrowRight size={14}/></a></div>
    <div className="services-grid">{services.map((service, i) => <article className="service-tile" key={service.title}><Image src={service.image} alt={`${service.title}`} fill sizes="(max-width: 680px) 50vw, 30vw" className="image"/><span className="service-num">0{i+1} / 08</span><div className="service-label"><h3>{service.title}</h3><p>{service.description}</p></div></article>)}</div>
  </div></section>;
}
