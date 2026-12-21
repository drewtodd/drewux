// Accessibility report. Runs in CI but does not block deploys yet.
const chromeLaunchConfig = {
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    // Block third parties so test runs don't count as Google Analytics visits.
    '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost',
  ],
};
if (process.env.CHROME_PATH) chromeLaunchConfig.executablePath = process.env.CHROME_PATH;

module.exports = {
  defaults: { standard: 'WCAG2AA', runners: ['axe', 'htmlcs'], timeout: 30000, chromeLaunchConfig },
  urls: [
    '/',
    '/about/',
    '/posts/',
    '/tags/accessibility/',
    '/posts/2016-06-19-mobile-layouts/',
    '/posts/wcag-22-what-designers-and-website-owners-need-to-know/',
    '/404.html',
  ].map((p) => `http://localhost:8080${p}`),
};
