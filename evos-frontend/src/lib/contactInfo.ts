export const COMPANY_EMAIL = 'Booklynkev@gmail.com';

export const PHONE_NUMBERS = ['+91 99342 72425', '+91 86375 03871'];

export const FOCO_PHONE = '+91 72507 16105';

export const toTelHref = (phone: string): string => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const toWhatsAppHref = (phone: string, message?: string): string => {
  const digits = phone.replace(/[^\d]/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
};

export const COMPANY_ADDRESS_LINES = [
  'Booklynkev, Tower-01, 1016,',
  'Assotech Business Cresterra,',
  'Sector 135, Noida, Gautam Budha Nagar,',
  'Uttar Pradesh - 201301',
];
