// Appliances, their pages and the issues customers can pick.
import { site } from '@/config/site';
import type { IconName } from '@/components/Icon';
import { trackContact } from './track';

export type Issue = { id: string; label: string; icon: IconName };
export type Appliance = {
  id: string;
  slug: string;
  name: string;
  phrase: string;
  image: string;
  imageAlt: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  issues: Issue[];
  /** Optional extra section on the appliance page: plain answers to what people search for. */
  about?: { heading: string; paragraphs: string[] };
};

export const OTHER_ISSUE: Issue = { id: 'other', label: 'Other issue', icon: 'dots' };

export const appliances: Appliance[] = [
  {
    id: 'washing-machine',
    slug: 'washing-machine-repair',
    name: 'Washing machine',
    phrase: 'washing machine',
    image: 'washing-machine',
    imageAlt: 'Front-load washing machine in a bright laundry corner',
    title: 'Washing machine repair',
    metaTitle: 'Washing machine repair, service & cleaning in Bangalore',
    metaDescription:
      'Washing machine not working or not spinning? Repair, servicing and automatic washing machine cleaning at home in Bangalore. ₹199 repair inspection.',
    lede: 'Washing machine repair, servicing and cleaning at your home in Bengaluru, for front-load and top-load machines.',
    issues: [
      { id: 'not-draining', label: 'Not draining', icon: 'drain' },
      { id: 'not-spinning', label: 'Not spinning', icon: 'spin' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
      { id: 'service', label: 'Service or cleaning', icon: 'check' },
    ],
    about: {
      heading: 'Washing machine repair at home in Bangalore',
      paragraphs: [
        'Washing machine not working, not spinning, not draining or leaking? Our technician comes to your home, finds the fault and shares an estimate before any work starts. Most repairs are done on the spot, in the same visit.',
        'We repair and service front-load and top-load washing machines. Book a washing machine service on its own, no repair needed. After a repair, your next general service is free if you book it within 6 months.',
        'We also offer an automatic washing machine cleaning service at home, for fully automatic front-load and top-load machines. Book it on its own, whenever your machine needs a clean.',
        'Looking for washing machine repair near you? We cover several areas of Bangalore. Check your area and we’ll confirm whether we can visit.',
      ],
    },
  },
  {
    id: 'refrigerator',
    slug: 'refrigerator-repair',
    name: 'Refrigerator',
    phrase: 'refrigerator',
    image: 'refrigerator',
    imageAlt: 'Stainless steel double-door refrigerator in a kitchen',
    title: 'Refrigerator repair',
    metaTitle: 'Refrigerator repair & service in Bangalore · ₹199 visit',
    metaDescription:
      'Fridge not cooling or not working? Refrigerator repair and servicing at home in Bangalore. ₹199 inspection, credited if you go ahead.',
    lede: 'Refrigerator repair and servicing at your home in Bengaluru, for single-door, double-door and side-by-side fridges.',
    issues: [
      { id: 'not-cooling', label: 'Not cooling', icon: 'thermo' },
      { id: 'excess-ice', label: 'Excess ice', icon: 'snow' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
      { id: 'service', label: 'Service', icon: 'check' },
    ],
    about: {
      heading: 'Refrigerator repair at home in Bangalore',
      paragraphs: [
        'Fridge not cooling, not working, icing up or leaking? Our technician comes to your home, finds the fault and shares an estimate before any work starts. Most repairs are done on the spot, in the same visit.',
        'We repair and service single-door, double-door and side-by-side refrigerators. Book a refrigerator service on its own, no repair needed. After a repair, your next general service is free if you book it within 6 months. Any parts or gas top-up needed are charged.',
        'Looking for fridge repair near you? We cover several areas of Bangalore. Check your area and we’ll confirm whether we can visit.',
      ],
    },
  },
  {
    id: 'ac',
    slug: 'ac-repair',
    name: 'AC',
    phrase: 'AC',
    image: 'ac-hero',
    imageAlt: 'Wall-mounted split AC in a living room',
    title: 'AC repair',
    metaTitle: 'AC repair, service & cleaning in Bangalore · ₹199 visit',
    metaDescription:
      'AC not cooling or not working? Split and window AC repair, servicing and AC cleaning at home in Bangalore. ₹199 repair inspection.',
    lede: 'AC repair, servicing and cleaning at your home in Bengaluru, for split and window ACs.',
    issues: [
      { id: 'not-cooling', label: 'Not cooling', icon: 'snow' },
      { id: 'leaking', label: 'Water leaking', icon: 'drop' },
      { id: 'noise', label: 'Unusual noise', icon: 'sound' },
      { id: 'service', label: 'Service or cleaning', icon: 'check' },
    ],
    about: {
      heading: 'AC repair, service and cleaning at home in Bangalore',
      paragraphs: [
        'AC not cooling, not working, leaking water or making a noise? Our technician comes to your home, finds the fault and shares an estimate before any work starts. Most repairs are done on the spot, in the same visit.',
        'We repair and service split and window ACs. Book an AC service on its own, no repair needed. After a repair, your next general service is free if you book it within 6 months. Any parts or gas top-up needed are charged.',
        'We also offer an AC cleaning service at home, for split and window ACs. Book it on its own, whenever your AC needs a clean.',
        'Looking for AC repair near you? We cover several areas of Bangalore. Check your area and we’ll confirm whether we can visit.',
      ],
    },
  },
];

export const byId: Record<string, Appliance> = Object.fromEntries(appliances.map((a) => [a.id, a]));
export const bySlug: Record<string, Appliance> = Object.fromEntries(appliances.map((a) => [a.slug, a]));
export const issuesFor = (a: Appliance) => [...a.issues, OTHER_ISSUE];

export const visitHref = (applianceId: string, issueId?: string) =>
  `/request-a-visit/?appliance=${applianceId}${issueId ? `&issue=${issueId}` : ''}`;

export const waUrl = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export function waText(applianceId?: string, issueId?: string) {
  const a = applianceId ? byId[applianceId] : undefined;
  if (!a) return 'Hi NammaRepair, I need help with an appliance repair.';
  const issue = issuesFor(a).find((i) => i.id === issueId);
  return `Hi NammaRepair, I need help with my ${a.phrase}.${issue ? `\nIssue: ${issue.label}` : ''}`;
}

/** Opens WhatsApp in a new tab (the app on phones), falling back to this tab if blocked. */
/** Opens WhatsApp from a form submit; `from` names the form for click tracking. */
export function openWhatsApp(text: string, from: string) {
  trackContact('whatsapp', from);
  const url = waUrl(text);
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
}
