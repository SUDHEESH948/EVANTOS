'use client';
import { useState, type FormEvent } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { formatInquiry, type InquiryValues, validateInquiry } from '@/lib/validation';
import { phonePrimary, phoneSecondary, whatsappLink } from '@/lib/whatsapp';

export default function Inquiry() {
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(['name','phone','eventType','eventDate','location','guests','requirements'].map(key => [key, String(form.get(key) ?? '').trim()])) as InquiryValues;
    const validationError = validateInquiry(values);
    if (validationError) { setError(validationError); return; }
    window.open(whatsappLink(formatInquiry(values)), '_blank', 'noopener,noreferrer');
    setError('');
  }
  return <section className="inquiry" id="inquiry"><div className="wrap inquiry-grid">
    <div><span className="eyebrow">Let’s start with a conversation</span><h2 className="section-title">Tell us what you’re celebrating.</h2><p className="copy">Share a few details and we’ll help you think through the food, setting and flow of your event. Your inquiry opens in WhatsApp for you to review and send.</p><div className="inquiry-contact"><a href={`tel:+${phonePrimary}`}><Phone size={15}/> +91 9074 642 713</a><a href={`tel:+${phoneSecondary}`}><Phone size={15}/> +91 9447 242 713</a><span><MapPin size={15}/> Koppam, Pattambi, Kerala</span></div></div>
    <form className="inquiry-form" onSubmit={submit}>
      <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" autoComplete="name" required placeholder="Your name"/></div>
      <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() -]{7,}" placeholder="Your number"/></div>
      <div className="field"><label htmlFor="eventType">Event type *</label><select id="eventType" name="eventType" required defaultValue=""><option value="" disabled>Select event</option>{['Wedding','Traditional Kerala Sadya','Reception','Corporate event','Private celebration','Other'].map(value=><option key={value}>{value}</option>)}</select></div>
      <div className="field"><label htmlFor="eventDate">Event date *</label><input id="eventDate" name="eventDate" type="date" required/></div>
      <div className="field"><label htmlFor="location">Event location *</label><input id="location" name="location" required placeholder="Town or venue"/></div>
      <div className="field"><label htmlFor="guests">Expected guest count *</label><input id="guests" name="guests" type="number" min="1" required placeholder="Approximate number"/></div>
      <div className="field full"><label htmlFor="requirements">Additional requirements</label><textarea id="requirements" name="requirements" placeholder="Tell us anything else that would help us understand your plans."/></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button form-submit" type="submit">Send Inquiry via WhatsApp <ArrowRight size={15}/></button>
    </form>
  </div></section>;
}
