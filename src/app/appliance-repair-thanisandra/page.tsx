import { LocalityPage, localityMeta } from '@/components/LocalityPage';
import { localityBySlug } from '@/lib/localities';

const l = localityBySlug['appliance-repair-thanisandra'];

export const metadata = localityMeta(l);

export default function ThanisandraPage() {
  return <LocalityPage l={l} />;
}
