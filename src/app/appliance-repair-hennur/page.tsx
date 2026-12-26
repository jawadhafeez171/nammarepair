import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

const l = localityBySlug['appliance-repair-hennur'];

export const metadata = localityMeta(l);

export default function HennurPage() {
  return <LocalityPage l={l} />;
}
