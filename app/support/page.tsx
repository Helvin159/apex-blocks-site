import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Support',
  description: 'Help and contact for the Apex Blocks mobile game.',
  alternates: { canonical: '/support/' },
};

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function Support() {
  return (
    <article className="wrap doc">
      <h1>Support</h1>
      <div className="card">
        <p>
          Found a bug, stuck, or have an idea? Email {mail}. Include your phone model, what happened, and a screenshot if
          you can.
        </p>
      </div>

      <h2>How do I play?</h2>
      <p>
        Drag pieces from the tray onto the 8×8 grid. Fill a complete row or column to clear it. Clear lines on
        back-to-back moves to build a combo and multiply your points. The race ends when none of your pieces fit.
      </p>

      <h2>How do I unlock new liveries?</h2>
      <p>
        Every point from every race adds to your career points. Rain Race unlocks at 5,000 and Desert Dusk at 15,000. You
        can also unlock each one by watching three optional ads, or both at once with Remove Ads.
      </p>

      <h2>I bought Remove Ads. How do I get it back on a new phone?</h2>
      <p>
        Open SETUP in the game and tap “Restore Purchases”, signed in with the same Apple Account or Google account you
        used to buy it. Purchases don’t move between iPhone and Android.
      </p>

      <h2>I bought Remove Ads. Why can I still watch ads?</h2>
      <p>
        Remove Ads ends the ads that appear between races. The optional ones, like the Pit Stop, stay available and only
        play if you tap them.
      </p>

      <h2>How do I get a refund?</h2>
      <p>
        Apple and Google handle payments and refunds. For App Store purchases, use{' '}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2 id="report-an-ad">How do I report an inappropriate ad?</h2>
      <p>
        Tap the small AdChoices icon on the ad to report it to Google. You can also email {mail} with a screenshot of the
        ad and roughly when you saw it, and I’ll block it.
      </p>

      <h2>How do I change my ad privacy choices?</h2>
      <p>
        Where your region requires it, open SETUP and tap “Privacy choices”. On iPhone you can also change tracking
        permission in Settings &gt; Privacy &amp; Security &gt; Tracking. The <Link href="/privacy/">Privacy Policy</Link>{' '}
        has the details.
      </p>

      <h2>How do I turn off sound or vibration?</h2>
      <p>Open SETUP from the home screen or the pause menu. On iPhone, the silent switch also mutes the game.</p>

      <h2>Will I lose my progress if I delete the game?</h2>
      <p>
        Yes. Your scores and unlocks are saved only on your phone. Purchases can be restored; scores and career points
        can’t.
      </p>
    </article>
  );
}
