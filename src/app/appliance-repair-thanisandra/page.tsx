import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

// Refresh every 10 minutes so the Christmas offer card switches off on time (see components/Offer.tsx).
export const revalidate = 600;

const l = localityBySlug['appliance-repair-thanisandra'];

export const metadata = localityMeta(l);

export default function ThanisandraPage() {
  return <LocalityPage l={l} />;
}
