import '@/styles/globals.css';

// The flag is inlined at build time (next.config.js). It must stay a direct
// `process.env.…` comparison so webpack drops the unused branch and only the
// active version's CSS ships.
if (process.env.PORTFOLIO_VERSION === 'v2') require('@/styles/v2.css');
if (process.env.PORTFOLIO_VERSION === 'v3') require('@/styles/v3.css');

export { default } from '@version/Shell';
