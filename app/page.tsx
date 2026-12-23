import Image from 'next/image';
import Link from 'next/link';
import { Blocks } from '@/components/Blocks';
import { StartLights } from '@/components/StartLights';
import { site } from '@/lib/site';

const calls = [
  { call: 'Overtake!', move: 'Clear a line right after another clear', worth: 'Combo grows' },
  { call: 'Slipstream!', move: 'Clear two lines with one piece', worth: '4× a single line' },
  { call: 'Fastest lap!', move: 'Clear three or more with one piece', worth: '9× or better' },
];

const liveries = [
  { id: 'night', name: 'Night Race', unlock: 'Yours from the start' },
  { id: 'rain', name: 'Rain Race', unlock: '5,000 career points' },
  { id: 'dusk', name: 'Desert Dusk', unlock: '15,000 career points' },
];

function Shot({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return <Image className="shot" src={`/shots/${src}.webp`} width={720} height={1564} alt={alt} priority={priority} />;
}

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div>
          <h1 className="logo">
            <Blocks size={34} />
            <span className="apex">Apex</span> <span className="blocks-word">Blocks</span>
          </h1>
          <p className="lede">Fit the blocks. Clear the lines. Take Pole.</p>
          <p className="intro">
            An endless block puzzle with a night-race look. Races are short, the rules take ten seconds, and there is
            always a best score to beat.
          </p>
          <StartLights />
          {site.appStoreUrl ? (
            <a className="cta" href={site.appStoreUrl}>
              Download on the App Store
            </a>
          ) : (
            <p className="status">Coming soon to iPhone</p>
          )}
        </div>
        <Shot src="slipstream" alt="A row and a column clearing at once, with the call Slipstream!" priority />
      </section>

      <section className="wrap split">
        <div>
          <h2>Three pieces, one grid, no room for error</h2>
          <p>
            Drag pieces onto the 8×8 grid in any order. Fill a row or a column and it clears. Lines glow yellow before
            you let go, so you can see the move before you make it.
          </p>
          <p>The race ends when none of your pieces fit.</p>
        </div>
        <Shot src="line-up" alt="A yellow piece lined up to clear a row and a column, both glowing yellow" />
      </section>

      <section className="wrap">
        <h2>Big moves get a name</h2>
        <p className="narrow">
          Pull one off and the call flashes above the grid. The more lines you clear at once, the faster the points climb.
        </p>
        <table className="calls">
          <thead>
            <tr>
              <th scope="col">Call</th>
              <th scope="col">The move</th>
              <th scope="col">Worth</th>
            </tr>
          </thead>
          <tbody>
            {calls.map((c) => (
              <tr key={c.call}>
                <th scope="row">{c.call}</th>
                <td>{c.move}</td>
                <td>{c.worth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="wrap">
        <h2>Earn your livery</h2>
        <p className="narrow">
          Every point from every race counts toward your career total. Reach the mark and the whole game changes color.
        </p>
        <ul className="liveries">
          {liveries.map((l) => (
            <li key={l.id} className={`livery ${l.id}`}>
              <Blocks livery={l.id} size={30} />
              <h3>{l.name}</h3>
              <p>{l.unlock}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap split flip">
        <Shot src="new-pole" alt="The Chequered Flag screen showing a finish of 414 and New Pole!" />
        <div>
          <h2>Ads stay off the track</h2>
          <p>Apex Blocks is free and paid for by ads. They never appear during a race.</p>
          <ul>
            <li>Some races are followed by an ad. Your first session has none of those.</li>
            <li>Watching an ad for a Pit Stop or a livery is always your choice.</li>
            <li>One Remove Ads purchase ends the ads between races and unlocks every livery.</li>
          </ul>
          <p>
            Questions? <Link href="/support/">Support</Link> has answers, and a real person reads the email.
          </p>
        </div>
      </section>
    </>
  );
}
