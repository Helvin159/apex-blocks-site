import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for the Apex Blocks mobile game.',
  alternates: { canonical: '/privacy/' },
};

// If the wording changes, change the effective date too.
export default function Privacy() {
  return (
    <article className="wrap doc">
      <h1>Privacy Policy</h1>
      <p className="muted">Effective date: November 11, 2026</p>

      <p>Apex Blocks (“the game”) is an endless block puzzle game for iPhone and Android, made by Helvin Rymer, an independent developer (“I”, “me”). This policy explains what information is involved when you play, who handles it, and the choices you have.</p>

      <div className="card">
      <strong>In short:</strong> I don’t run any servers, and I don’t ask for your name, email or any account. Your game progress stays on your phone. The game shows ads from Google AdMob, and Google may collect device information to show and measure those ads, with your consent where the law requires it.
      </div>

      <h2>1. Information stored on your device</h2>
      <p>The game saves the following only on your device, so it can remember your progress and settings:</p>
      <ul>
      <li>Best score (“Pole”), career points, number of races played and launch count</li>
      <li>Your selected livery (color theme) and unlock progress</li>
      <li>Sound and vibration settings</li>
      <li>Whether you’ve purchased Remove Ads</li>
      </ul>
      <p>This information is never sent to me. Deleting the game deletes it.</p>

      <h2>2. Advertising (Google AdMob)</h2>
      <p>The game is free and supported by ads served through Google AdMob, using the Google Mobile Ads SDK. To show, measure and limit ads, and to prevent fraud, Google may collect and process information such as:</p>
      <ul>
      <li>Device identifiers, including the advertising identifier (on iPhone, only if you allow tracking; see below)</li>
      <li>IP address and approximate location derived from it</li>
      <li>Device and app information (model, operating system, language, app version)</li>
      <li>Ad interactions, such as ads viewed or tapped</li>
      <li>Diagnostic information, such as SDK performance and crash data</li>
      </ul>
      <p>Google acts under its own privacy policy. You can learn how Google uses information from apps that use its services at <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>, and read Google’s Privacy Policy at <a href="https://policies.google.com/privacy">policies.google.com/privacy</a>.</p>
      <p>Some ads are optional “rewarded” ads that you choose to watch, for example to continue a race (“Pit Stop”) or to unlock a livery. Watching or not watching them is always your choice.</p>

      <h2>3. Your consent and choices</h2>
      <ul>
      <li><strong>EEA, UK and Switzerland:</strong> before any ads load, the game shows Google’s consent form so you can accept or decline personalized ads and data processing. Without consent, ads that require it are not shown.</li>
      <li><strong>US states with privacy laws:</strong> where required, the game shows Google’s notice and lets you opt out of the sale or sharing of personal information for targeted advertising.</li>
      <li><strong>iPhone tracking:</strong> the game asks permission through Apple’s App Tracking Transparency prompt before the advertising identifier can be used. If you choose “Ask App Not to Track”, ads still appear but are less personalized. You can change this anytime in iPhone Settings &gt; Privacy &amp; Security &gt; Tracking.</li>
      <li><strong>Changing your choices:</strong> where your region requires it, open SETUP in the game and tap “Privacy choices” to review or change your consent.</li>
      <li><strong>Android:</strong> you can reset or delete your advertising ID in your device’s Google or Privacy settings.</li>
      </ul>

      <h2>4. Purchases</h2>
      <p>The optional “Remove Ads” purchase is processed entirely by Apple (App Store) or Google (Google Play). I never receive your payment details. The game only learns whether the purchase is active so it can turn off between-race ads and restore your purchase.</p>

      <h2>5. Crash reports and diagnostics</h2>
      <p>If you choose to share diagnostics with app developers in your device settings, Apple or Google may provide me with anonymous crash reports and usage statistics. These don’t identify you personally.</p>

      <h2>6. Children</h2>
      <p>Apex Blocks is intended for a general audience aged 13 and over and is not directed at children under 13. I don’t knowingly collect personal information from children. If you believe a child has provided personal information through the game, contact me and I’ll help resolve it.</p>

      <h2>7. Legal basis (EEA and UK users)</h2>
      <p>Personalized advertising and the related use of device identifiers rely on your consent, which you can withdraw at any time through “Privacy choices”. Saving your progress on your device is necessary to provide the game you asked to use.</p>

      <h2>8. Your rights</h2>
      <p>Depending on where you live, you may have rights to access, correct, delete or restrict the use of your personal information, to object to processing, and to complain to your local data protection authority. Because I don’t store your personal information on any server, most requests are best handled by changing your choices in the game, deleting the game, or contacting Google about advertising data. You can also contact me using the details below and I’ll help.</p>

      <h2>9. Changes to this policy</h2>
      <p>If this policy changes, I’ll update it on this page and change the effective date above. Significant changes will also be noted in the game’s update notes.</p>

      <h2>10. Contact</h2>
      <p>Helvin Rymer<br />Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </article>
  );
}
