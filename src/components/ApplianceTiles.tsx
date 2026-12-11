import Link from 'next/link';
import { appliances } from '@/lib/appliances';
import { Icon } from './Icon';
import { Photo } from './Photo';

export function ApplianceTiles({ exclude }: { exclude?: string }) {
  return (
    <ul className="tiles">
      {appliances
        .filter((a) => a.id !== exclude)
        .map((a) => (
          <li key={a.id}>
            <Link className="tile" href={`/${a.slug}/`}>
              <Photo name={a.image} alt="" sizes="(min-width: 960px) 360px, 34vw" />
              <span className="tile__label">
                {a.name}
                <Icon name="chevron" className="icon icon--sm" />
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
