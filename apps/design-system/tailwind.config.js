import sharedConfig from 'config-tailwind/tailwind.config.js';

export default {
  ...sharedConfig,
  content: [
    '../../packages/loka/src/**/*.{js,ts,jsx,tsx}',
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
};
