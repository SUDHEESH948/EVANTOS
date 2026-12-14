import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'EVANTOS — Caterers & Event Planners | Koppam, Kerala',
  description: 'Thoughtful catering, Kerala sadya and beautifully planned celebrations in Koppam, Pattambi and across Kerala.',
  openGraph: { title: 'EVANTOS — Gather beautifully', description: 'Catering and event experiences, thoughtfully made in Kerala.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { '@context': 'https://schema.org', '@type': 'Caterer', name: 'EVANTOS — Caterers & Event Planners', telephone: ['+919074642713', '+919447242713'], address: { '@type': 'PostalAddress', addressLocality: 'Koppam, Pattambi', addressRegion: 'Kerala', addressCountry: 'IN' }, areaServed: 'Kerala' };
  return <html lang="en"><body className={`${playfair.variable} ${jakarta.variable}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}
  </body></html>;
}
