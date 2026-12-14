export type Service = { title: string; description: string; image: string };

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=82`;

export const services: Service[] = [
  { title: 'Wedding Catering', description: 'A considered menu and warm, attentive hospitality for the day you will remember.', image: img('photo-1511795409834-ef04bbd61622') },
  { title: 'Traditional Kerala Sadya', description: 'A generous banana-leaf feast, prepared with care and served with tradition.', image: img('photo-1547592180-85f173990554') },
  { title: 'Reception Catering', description: 'Beautifully paced dining for evenings filled with family and friends.', image: img('photo-1519225421980-715cb0215aed') },
  { title: 'Corporate Events', description: 'Reliable, well-presented food for meetings, launches and team gatherings.', image: img('photo-1517248135467-4c7edcad34c4') },
  { title: 'Private Celebrations', description: 'Personal menus for birthdays, anniversaries and occasions at home.', image: img('photo-1519671482749-fd09be7ccebf') },
  { title: 'Live Food Counters', description: 'Freshly prepared stations that bring the kitchen into the celebration.', image: img('photo-1555939594-58d7cb561ad1') },
  { title: 'Stage & Event Decoration', description: 'Thoughtful visual details to make your venue feel distinctly yours.', image: img('photo-1464366400600-7168b8af9bc3') },
  { title: 'Complete Event Planning', description: 'Coordination from the first conversation through the final farewell.', image: img('photo-1519167758481-83f550bb49b3') },
];
