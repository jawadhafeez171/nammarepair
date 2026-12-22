import { Icon } from './Icon';

// Christmas special: the existing ₹150 first-repair discount leads the card until the end of 25 December (IST).
// Pages showing this card refresh every 10 minutes (`revalidate`), so it switches back without a deploy.
const XMAS_END = Date.parse('2026-12-26T00:00:00+05:30');

/** True until the Christmas offer ends; other components use it to match the offer card. */
export const isXmas = () => Date.now() < XMAS_END;

export function Offer({ variant = '' }: { variant?: string }) {
  if (isXmas()) {
    return (
      <div className={`offer offer--xmas ${variant}`}>
        <svg className="offer__cap" viewBox="0 0 64 56" aria-hidden="true">
          <path className="offer__cap-red" d="M7 41C9 22 24 6 43 7c11 1 17 9 15 21l-5-1c0-6-4-10-9-9 2 7 4 15 4 23z" />
          <path className="offer__cap-fold" d="M44 18c2 7 4 15 4 23h-6c0-8-1-15-3-21z" />
          <rect className="offer__cap-fur" x="3" y="37" width="49" height="12" rx="6" />
          <circle className="offer__cap-fur" cx="56" cy="29" r="6.5" />
        </svg>
        <p className="offer__tag">
          <Icon name="gift" className="icon icon--sm" /> Christmas special
        </p>
        <p className="offer__ends">Ends 25 Dec</p>
        <p className="offer__price">
          <span className="offer__amount">₹150 off</span>
          <span className="offer__label">your first repair</span>
        </p>
        <p className="offer__note">₹199 inspection, credited to repair</p>
      </div>
    );
  }
  return (
    <div className={`offer ${variant}`}>
      <p className="offer__price">
        <span className="offer__amount">₹199</span>
        <span className="offer__label">doorstep inspection</span>
      </p>
      <p className="offer__note">Visit fee credited toward repair</p>
    </div>
  );
}
