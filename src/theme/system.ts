import {createSystem, defaultConfig, defineConfig} from '@chakra-ui/react';
import {colors, fontFamily, fontSizes, fontWeights, radii} from './tokens';

/** Turns the plain values of tokens.ts into Chakra token definitions (`{value}` leaves). */
function toTokens(tree: object): Record<string, any> {
  return Object.fromEntries(
    Object.entries(tree).map(([key, node]) => [
      key,
      typeof node === 'object' ? toTokens(node) : {value: node},
    ])
  );
}

const config = defineConfig({
  globalCss: {
    'html, body, #root': {minHeight: '100%'},
    'html, body': {bg: 'fill.gray'},
    body: {
      color: 'text.primary',
      fontSize: 'text.base',
      lineHeight: 1.5,
    },
  },
  theme: {
    tokens: {
      colors: toTokens(colors),
      fonts: {body: {value: fontFamily}, heading: {value: fontFamily}},
      fontSizes: toTokens(fontSizes),
      fontWeights: toTokens(fontWeights),
      radii: toTokens(radii),
    },
  },
});

export const system = createSystem(defaultConfig, config);
