export const requiredInquiryFields = ['name', 'phone', 'eventType', 'eventDate', 'location', 'guests'] as const;
export type InquiryValues = Record<(typeof requiredInquiryFields)[number] | 'requirements', string> & { services?: string };

export function validateInquiry(values: InquiryValues): string | null {
  if (requiredInquiryFields.some((field) => !values[field]?.trim())) {
    return 'Please complete all required fields before continuing.';
  }
  if (!/^[+0-9() -]{7,}$/.test(values.phone)) {
    return 'Please enter a valid phone number.';
  }
  if (!/^\d+$/.test(values.guests) || Number(values.guests) < 1) {
    return 'Please enter an expected guest count of at least one.';
  }
  return null;
}

export function formatInquiry(values: InquiryValues): string {
  return [
    'Hello EVANTOS, I would like to enquire about an event.', '',
    `Name: ${values.name}`, `Phone: ${values.phone}`, `Event type: ${values.eventType}`,
    `Event date: ${values.eventDate}`, `Event location: ${values.location}`,
    `Services: ${values.services || "To discuss"}`,
    `Expected guests: ${values.guests}`, `Additional requirements: ${values.requirements || 'None shared'}`,
  ].join('\n');
}
