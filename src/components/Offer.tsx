import { Icon } from './Icon';

// Seasonal promo: the existing ₹150 first-repair discount leads the card until PROMO_END (IST).
// Pages showing this card refresh every 10 minutes (`revalidate`), so it switches back to the ₹199 card without a deploy.
// For the next season, change the name, the end date and the "Ends" label together.
const PROMO_NAME = 'New Year special';
const PROMO_ENDS_LABEL = 'Ends 1 Jan';
const PROMO_END = Date.parse('2027-01-02T00:00:00+05:30');

/** True while the seasonal promo runs; other components use it to match the offer card. */
export const isPromo = () => Date.now() < PROMO_END;

/** Promo only: a true capacity note (visits per day are limited), shown near the hero button or card. */
export function SlotsNote({ className = '' }: { className?: string }) {
  if (!isPromo()) return null;
  return (
    <p className={`slots ${className}`}>
      <Icon name="clock" className="icon icon--sm" /> Limited slots each day. Book now.
    </p>
  );
}

export function Offer({ variant = '' }: { variant?: string }) {
  if (isPromo()) {
    return (
      // Coupon ticket in the brand colours: a red stub with the amount, a perforated edge, and the details on near-black.
      <div className={`offer offer--promo offer--ticket ${variant}`}>
        <p className="ticket__stub">
          <span className="ticket__amount">₹150</span>
          <span className="ticket__off">off</span>
        </p>
        <div className="ticket__body">
          <p className="ticket__tag">
            <svg className="ticket__spark" viewBox="0 0 32 24" aria-hidden="true">
              <path d="M12 2l1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6z" fill="#fda29b" />
              <path d="M24 11l.9 2.6 2.6.9-2.6.9L24 18l-.9-2.6-2.6-.9 2.6-.9z" fill="#ffffff" />
              <circle cx="5" cy="19" r="1.6" fill="#ffffff" />
              <circle cx="27" cy="4" r="1.3" fill="#fda29b" />
            </svg>
            {PROMO_NAME}
          </p>
          <p className="ticket__label">on your first repair</p>
          <p className="ticket__ends">
            <Icon name="clock" className="icon icon--sm" /> {PROMO_ENDS_LABEL}
          </p>
        </div>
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
