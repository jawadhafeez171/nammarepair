// Appliances, their pages and the issues customers can pick.
// Used by the appliance pages, the Request a Visit form and the callback overlay.

export const OTHER_ISSUE = { id: 'other', label: 'Other issue', icon: 'dots' };

export const appliances = [
  {
    id: 'washing-machine',
    name: 'Washing machine',
    phrase: 'washing machine',
    path: '/washing-machine-repair/',
    image: 'washing-machine',
    imageAlt: 'Front-load washing machine in a bright laundry corner',
    title: 'Washing machine repair',
    metaTitle: 'Washing machine repair at your doorstep in Bengaluru · ₹199 inspection',
    metaDescription:
      'Doorstep washing machine repair in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead. Not draining, not spinning or leaking? Call or WhatsApp.',
    lede: 'Doorstep diagnosis and repair for front-load and top-load washing machines in Bengaluru homes.',
    issues: [
      { id: 'not-draining', label: 'Not draining', icon: 'drain' },
      { id: 'not-spinning', label: 'Not spinning', icon: 'spin' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
    ],
  },
  {
    id: 'refrigerator',
    name: 'Refrigerator',
    phrase: 'refrigerator',
    path: '/refrigerator-repair/',
    image: 'refrigerator',
    imageAlt: 'Stainless steel double-door refrigerator in a kitchen',
    title: 'Refrigerator repair',
    metaTitle: 'Refrigerator repair at your doorstep in Bengaluru · ₹199 inspection',
    metaDescription:
      'Doorstep refrigerator repair in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead. Not cooling, excess ice or leaking? Call or WhatsApp.',
    lede: 'Doorstep diagnosis and repair for single-door, double-door and side-by-side refrigerators in Bengaluru homes.',
    issues: [
      { id: 'not-cooling', label: 'Not cooling', icon: 'thermo' },
      { id: 'excess-ice', label: 'Excess ice', icon: 'snow' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
    ],
  },
  {
    id: 'ac',
    name: 'AC',
    phrase: 'AC',
    path: '/ac-repair/',
    image: 'ac-hero',
    imageAlt: 'Wall-mounted split AC in a living room',
    title: 'AC repair',
    metaTitle: 'AC repair at your doorstep in Bengaluru · ₹199 inspection',
    metaDescription:
      'Doorstep split and window AC repair in Bengaluru. ₹199 inspection, credited toward the repair if you go ahead. Not cooling, leaking or noisy? Call or WhatsApp.',
    lede: 'Doorstep diagnosis and repair for split and window ACs in Bengaluru homes.',
    issues: [
      { id: 'not-cooling', label: 'Not cooling', icon: 'snow' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
      { id: 'noise', label: 'Unusual noise', icon: 'sound' },
    ],
  },
];

export const byId = Object.fromEntries(appliances.map((a) => [a.id, a]));

// Shape shipped to the browser for form prefill and WhatsApp messages.
export const clientData = appliances.map((a) => ({
  id: a.id,
  name: a.name,
  phrase: a.phrase,
  issues: [...a.issues, OTHER_ISSUE].map(({ id, label }) => ({ id, label })),
}));
