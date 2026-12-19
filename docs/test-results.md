# Local test results

- `npm run build` passed TypeScript checking and Vite production build.
- `npm run test:browser` passed in headless Chrome against a locally started Vite server.
- All 36 files in `public/assets/` decoded in the browser.
- Rendered image elements were checked for decoding failures after loading.
- Navigation, project filtering, internal anchor targets, mobile menu, and tablet/mobile horizontal overflow checks passed.
- No page or console errors were recorded during the final test.

The test does not confirm the real-world identity of a construction project or verify external links and email delivery.
