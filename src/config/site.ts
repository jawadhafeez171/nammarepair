// Business details shown across the site. Replace the placeholders before going live.
export const site = {
  url: 'https://nammarepair.com',
  name: 'NammaRepair.com',
  phone: {
    tel: '+910000000000', // TODO: verified business number
    display: '+91 00000 00000',
  },
  whatsapp: '910000000000', // TODO: WhatsApp number, international format without +
  hours: '', // e.g. 'Mon–Sat, 9am–7pm'. Shown on About & Contact when set.
  privacyUpdated: '11 December 2026',
} as const;

export const isPlaceholderNumber = /^\+?91?0+$/.test(site.phone.tel) || /^9?1?0+$/.test(site.whatsapp);
