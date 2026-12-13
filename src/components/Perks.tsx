import { Icon, type IconName } from './Icon';

// The three customer offers. Terms here must match the FAQ answers in substance.
export const PERKS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'tag',
    title: '₹150 off your first repair',
    text: 'Taken off the repair bill on your first booking.',
  },
  {
    icon: 'gift',
    title: 'Next general service free',
    text: 'Book within 6 months, for any appliance. Parts and gas extra.',
  },
  {
    icon: 'shield',
    title: '365-day NammaRepair warranty',
    text: 'On the parts we replace. From us, not the brand.',
  },
];

// Short lines for the offers ticker; the full terms are in the FAQ.
const TICKER = ['₹150 off your first repair', 'Free general service within 6 months', '365-day warranty on parts'];

export function Perks() {
  const group = (copy: number) => (
    <ul key={copy} className="ticker__group" aria-hidden={copy > 0 || undefined}>
      {TICKER.map((t, i) => (
        <li key={t} className="ticker__item">
          <Icon name={PERKS[i].icon} className="icon icon--sm" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="perks-section" aria-label="Offers">
      {/* One slim looping line. Four copies keep the loop seamless on wide screens;
          only the first is read by screen readers. Full terms are in the FAQ. */}
      <div className="ticker">
        <div className="ticker__track">{[0, 1, 2, 3].map(group)}</div>
      </div>
    </section>
  );
}
