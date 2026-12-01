import { defineEcConfig } from 'astro-expressive-code';
import { pluginCollapsible } from 'expressive-code-collapsible';

export default defineEcConfig({
  plugins: [pluginCollapsible({
    lineThreshold: 15,
    previewLines: 8,
    defaultCollapsed: true,
  })],
});
