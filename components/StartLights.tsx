import { site } from '@/lib/site';

/**
 * The start-light gantry doubles as launch status: the lights come on one by
 * one and hold while we wait for the App Store, then all go out once we're live.
 */
export function StartLights() {
  return (
    <div className={site.appStoreUrl ? 'gantry is-live' : 'gantry'} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span className="pod" key={i}>
          <i style={{ animationDelay: `${0.5 + i * 0.55}s` }} />
          <i style={{ animationDelay: `${0.5 + i * 0.55}s` }} />
        </span>
      ))}
    </div>
  );
}
