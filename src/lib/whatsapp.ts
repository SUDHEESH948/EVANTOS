export const phonePrimary = '919074642713';
export const phoneSecondary = '919447242713';

export function whatsappLink(message: string): string {
  return `https://wa.me/${phonePrimary}?text=${encodeURIComponent(message)}`;
}
