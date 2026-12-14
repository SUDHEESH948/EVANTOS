import { Phone, MessageCircle } from 'lucide-react';
import { phonePrimary, whatsappLink } from '@/lib/whatsapp';
export default function MobileActionBar() {
  return <div className="mobile-bar"><a href={`tel:+${phonePrimary}`}><Phone size={15}/> Call</a><a href={whatsappLink('Hello EVANTOS, I would like to enquire about an event.')} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp</a></div>;
}
