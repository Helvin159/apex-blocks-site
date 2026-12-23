const email = process.env.SUPPORT_EMAIL;

// Never publish a support page without a working address.
if (!email && process.env.NETLIFY) {
  throw new Error('Set SUPPORT_EMAIL in Netlify: Project configuration > Environment variables.');
}

/** Everything you are likely to change lives here. */
export const site = {
  name: 'Apex Blocks',
  url: 'https://apexblocks.mrrymer.com',
  developer: 'Helvin Rymer',

  /** Set outside the repo, so the address is not in public source code. */
  email: email ?? 'support@example.com',

  /**
   * Set both on launch day, e.g.
   *   appStoreId: '1234567890'
   *   appStoreUrl: 'https://apps.apple.com/app/id1234567890'
   * The start lights go out, the download button appears and iPhones
   * get Apple's Smart App Banner.
   */
  appStoreId: null as string | null,
  appStoreUrl: null as string | null,
};

export const disclaimer =
  'Apex Blocks is an independent game and is not affiliated with, endorsed by or connected to any motorsport series, team or organization.';
