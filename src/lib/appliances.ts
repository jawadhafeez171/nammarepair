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
    slug: 'refrigerator-repair',
    name: 'Refrigerator',
    phrase: 'refrigerator',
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
    slug: 'ac-repair',
    name: 'AC',
    phrase: 'AC',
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
