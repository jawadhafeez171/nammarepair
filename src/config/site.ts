// Business details shown across the site.
export const site = {
  url: 'https://www.nammarepair.com',
  name: 'NammaRepair.com',
  phone: {
    tel: '+919742246518',
    display: '+91 97422 46518',
  },
  whatsapp: '919742246518', // international format without +
  email: 'nammarepair@gmail.com',
  hours: '', // e.g. 'Mon–Sat, 9am–7pm'. Shown on About & Contact when set.
  privacyUpdated: '14 December 2026',
  // Google Analytics 4 Measurement ID (G-XXXXXXXXXX). Empty = Analytics not loaded.
  // Don't also add a Google Analytics tag in GTM, or every visit is counted twice.
  gaId: 'G-7X1J16HMRB',
} as const;
