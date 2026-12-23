import Link from 'next/link';

export default function NotFound() {
  return (
    <article className="wrap doc">
      <h1>Off the track</h1>
      <p>
        There’s no page here. Head to the <Link href="/">home page</Link>, <Link href="/support/">Support</Link> or the{' '}
        <Link href="/privacy/">Privacy Policy</Link>.
      </p>
    </article>
  );
}
