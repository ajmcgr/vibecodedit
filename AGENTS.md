# Project rules

- Use the CDN asset pointer `src/assets/app-icon-fallback.png.asset.json` for missing app icons across discovery, sponsorships and sharing, so the fallback stays consistent without replacing real icons.
- Run frontend unit tests with Vitest using vitest.config.ts and src/test/setup.ts; mock network data to keep tests isolated from shared Launch data.