import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

const l = localityBySlug['appliance-repair-hegde-nagar'];

export const metadata = localityMeta(l);

export default function HegdeNagarPage() {
  return <LocalityPage l={l} />;
}
