const { i18n } = require('./next-i18next.config');

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n,
  reactStrictMode: true,
  // The badge covers the Settings button
  devIndicators: false,
};

module.exports = nextConfig;
