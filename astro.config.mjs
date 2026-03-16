// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';

import react from '@astrojs/react';

export default defineConfig({
  integrations: [sanity({
    projectId: 'l5k7a1q4',
    dataset: 'production',
    useCdn: true,
    studioBasePath: '/studio',  // Studio available at /studio
  }), react()]
});