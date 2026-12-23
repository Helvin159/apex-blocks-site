import Link from 'next/link';
import { disclaimer, site } from '@/lib/site';
import { Blocks } from './Blocks';

export function Header() {
  return (
    <header className="top wrap">
      <Link href="/" className="brand" aria-label="Apex Blocks home">
        <Blocks size={13} />
        <span className="wordmark">
          Apex <b>Blocks</b>
        </span>
      </Link>
      <nav aria-label="Main">
        <Link href="/support/">Support</Link>
        <Link href="/privacy/">Privacy</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="checker" aria-hidden="true" />
      <div className="wrap foot">
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <nav aria-label="Footer">
          <Link href="/support/">Support</Link>
          <Link href="/privacy/">Privacy Policy</Link>
        </nav>
        <p className="fine">
          © 2026 {site.developer}. {disclaimer}
        </p>
      </div>
    </footer>
  );
}
