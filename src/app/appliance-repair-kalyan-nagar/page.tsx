import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

const l = localityBySlug['appliance-repair-kalyan-nagar'];

export const metadata = localityMeta(l);

export default function KalyanNagarPage() {
  return <LocalityPage l={l} />;
}
