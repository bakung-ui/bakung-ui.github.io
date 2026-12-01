import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

import expressiveCode from 'astro-expressive-code';
import { pluginCollapsible } from 'expressive-code-collapsible';

export default defineConfig({
  site: 'https://bakung-ui.github.io',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      theme: 'catppuccin-latte'
    },
  },
  integrations: [
    expressiveCode({
      themes: 'catppuccin-latte',
      styleOverrides: {
        frames: {
          tooltipSuccessForeground: 'var(--font-color)',
          tooltipSuccessBackground: 'oklch(0.92 0.01 286.26)',
        },
      },
    }),
    mdx(),
  ],
  i18n: {
    locales: ["en", "id"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    }
  },
});
