import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

// Refresh every 10 minutes so the Christmas offer card switches off on time (see components/Offer.tsx).
export const revalidate = 600;

const l = localityBySlug['appliance-repair-hennur'];

export const metadata = localityMeta(l);

export default function HennurPage() {
  return <LocalityPage l={l} />;
}
