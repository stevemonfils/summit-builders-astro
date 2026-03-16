// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';

export default defineConfig({
  output: 'server',
  adapter: netlify(),
  integrations: [
    react(),
    sanity({
      projectId: 'l5k7a1q4',
      dataset: 'production',
      useCdn: true,
      studioBasePath: '/studio',
    })
  ]
});
```

Save it. Then push:
```
git add .
git commit -m "Add Netlify adapter for server rendering"
git push