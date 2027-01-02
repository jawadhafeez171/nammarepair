// The ₹299 doorstep inspection card used in page heroes.
export function Offer({ variant = '' }: { variant?: string }) {
  return (
    <div className={`offer ${variant}`}>
      <p className="offer__price">
        <span className="offer__amount">₹299</span>
        <span className="offer__label">doorstep inspection</span>
      </p>
      <p className="offer__note">Visit fee credited toward repair</p>
    </div>
  );
}
