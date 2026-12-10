const path = require('path');

// Portfolio version flag. Set PORTFOLIO_VERSION to v1 (classic), v2 (typewriter)
// or v3 (resume web); defaults to v1. Build-time: change the env var and redeploy.
const requested = process.env.PORTFOLIO_VERSION;
const version = ['v1', 'v2', 'v3'].includes(requested) ? requested : 'v1';

// STATIC_EXPORT=true builds a plain `out/` folder for GitHub Pages (see
// .github/workflows/nextjs.yml). Redirects/rewrites/API routes don't exist there.
const isExport = process.env.STATIC_EXPORT === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
    env: { PORTFOLIO_VERSION: version },
    // '@version/*' resolves to the selected version, so only that one is bundled.
    webpack(config) {
        config.resolve.alias['@version'] = path.join(__dirname, 'src/versions', version);
        // Keep webpack's persistent cache from mixing versions when the flag changes.
        if (config.cache && typeof config.cache === 'object') config.cache.version = version;
        return config;
    },
    ...(isExport
        ? {
            output: 'export',
            images: { unoptimized: true },
            basePath: process.env.PAGES_BASE_PATH || '',
        }
        : {
            images: { formats: ['image/avif', 'image/webp'] },
            // Dynamic sitemap; beforeFiles so it wins over any static public/sitemap.xml.
            async rewrites() {
                return { beforeFiles: [{ source: '/sitemap.xml', destination: '/api/sitemap' }] };
            },
            // v2/v3 are single pages; send old v1 routes home.
            async redirects() {
                return version !== 'v1'
                    ? [
                        { source: '/about', destination: '/', permanent: false },
                        { source: '/projects', destination: '/', permanent: false },
                    ]
                    : [];
            },
        }),
};

module.exports = nextConfig
