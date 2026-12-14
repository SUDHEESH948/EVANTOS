import { services } from '@/data/services';
export type GalleryItem = { category: string; image: string; alt: string };
const img = (id: string) => `/images/${id}.jpg`;
export const galleryCategories = ['All', ...services.map(service => service.title)];
export const galleryItems: GalleryItem[] = [
  ...services.map(({ title, image }) => ({ category: title, image, alt: title })),
  { category: 'Event Planning', image: img('photo-1511795409834-ef04bbd61622'), alt: 'Wedding table setting with soft natural light' },
  { category: 'Catering', image: img('photo-1547592180-85f173990554'), alt: 'Colourful dishes arranged for a shared meal' },
  { category: 'Stage Decor', image: img('photo-1519225421980-715cb0215aed'), alt: 'Wedding reception table and floral details' },
  { category: 'Car & Venue Setup', image: img('photo-1517248135467-4c7edcad34c4'), alt: 'Elegant dining room prepared for a gathering' },
  { category: 'Catering', image: img('photo-1555244162-803834f70033'), alt: 'Shared celebration meal on a long table' },
  { category: 'Event Planning', image: img('photo-1464366400600-7168b8af9bc3'), alt: 'Wedding reception with flowers and candlelight' },
  { category: 'Catering', image: img('photo-1555939594-58d7cb561ad1'), alt: 'Fresh food prepared for a catered event' },
];
