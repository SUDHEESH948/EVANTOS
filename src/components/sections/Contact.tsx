import { ArrowRight } from 'lucide-react';
import { phonePrimary, phoneSecondary, whatsappLink } from '@/lib/whatsapp';

const quickLinks = [['Home','#home'],['About','#about'],['Services','#services'],['Menus','#menus'],['Gallery','#gallery'],['Contact','#contact']];
export default function Contact() {
  return <section className="contact" id="contact"><div className="wrap contact-grid">
    <div><h2>EVANTOS</h2><div className="contact-title">Caterers & Event Planners</div><p className="contact-text">Karinganad, Koppam<br/>Kerala, India</p></div>
    <div><div className="contact-title">Speak with us</div><div className="contact-links"><a href={`tel:+${phonePrimary}`}>+91 9074 642 713</a><a href={`tel:+${phoneSecondary}`}>+91 9447 242 713</a><a href="mailto:info@evantosevents.com">info@evantosevents.com</a><a href="https://www.instagram.com/evantos.events/">@evantos.events</a><a href={whatsappLink('Hello EVANTOS, I would like to enquire about catering and event planning.')} target="_blank" rel="noreferrer">WhatsApp inquiry <ArrowRight size={13}/></a></div></div>
    <div><div className="contact-title">Explore EVANTOS</div><div className="contact-links">{quickLinks.map(([name, href])=><a href={href} key={href}>{name}</a>)}</div></div>
  </div></section>;
}
