import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1 className="h1">Page not found</h1>
        <p>
          That page doesn’t exist. Go to the <Link href="/">homepage</Link> or{' '}
          <Link href="/request-a-visit/">request a visit</Link>.
        </p>
      </div>
    </section>
  );
}
