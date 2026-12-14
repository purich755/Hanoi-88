const repo = process.env.GITHUB_PAGES ? '/Hanoi-88' : '';
/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  trailingSlash: true,
  basePath: repo,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: repo },
  reactStrictMode: false,
};
