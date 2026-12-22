import { Icon } from './Icon';

// Christmas special: the existing ₹150 first-repair discount leads the card until the end of 25 December (IST).
// Pages showing this card refresh every 10 minutes (`revalidate`), so it switches back without a deploy.
const XMAS_END = Date.parse('2026-12-26T00:00:00+05:30');

/** True until the Christmas offer ends; other components use it to match the offer card. */
export const isXmas = () => Date.now() < XMAS_END;

/** Christmas only: a true capacity note (visits per day are limited), shown under the hero button or card. */
export function SlotsNote({ className = '' }: { className?: string }) {
  if (!isXmas()) return null;
  return (
    <p className={`slots ${className}`}>
      <Icon name="clock" className="icon icon--sm" /> Limited slots each day. Book now.
    </p>
  );
}

export function Offer({ variant = '' }: { variant?: string }) {
  if (isXmas()) {
    return (
      <div className={`offer offer--xmas ${variant}`}>
        <p className="offer__top">
          <svg className="offer__holly" viewBox="0 0 32 24" aria-hidden="true">
            <path d="M15 13C11 13 7 10 3 11c2-2 1-5 3-6-1 3 4 2 4 5 1-2 4-2 5 0z" fill="#2f7d32" />
            <path d="M17 13c4 0 8-3 12-2-2-2-1-5-3-6 1 3-4 2-4 5-1-2-4-2-5 0z" fill="#3c9140" />
            <circle cx="13" cy="15" r="3" fill="#d0142c" />
            <circle cx="19" cy="15.5" r="3" fill="#d0142c" />
            <circle cx="16" cy="19.5" r="3" fill="#b30f25" />
          </svg>
          <span className="offer__tag">
            <Icon name="gift" className="icon icon--sm" /> Christmas special
          </span>
          <span className="offer__ends">Ends 25 Dec</span>
        </p>
        <p className="offer__price">
          <span className="offer__amount">₹150 off</span>
          <span className="offer__label">your first repair</span>
        </p>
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
