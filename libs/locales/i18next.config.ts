import { defineConfig, type Plugin } from 'i18next-cli';

const defaultNS = process.env.TRANSLATION_NAMESPACE || 'translation';

const requireAiPrefix = (): Plugin => ({
  name: 'require-ai-prefix',
  onEnd: (translation) => {
    if ([...translation.values()].some(({ key }) => !key.startsWith('ai:'))) {
      throw new Error("All translation keys must have the 'ai:' prefix.");
    }
  },
});

export default defineConfig({
  locales: ['en'],
  extract: {
    input: [
      '../ui-lib/lib/**/*.{js,jsx,ts,tsx}',
      '../../apps/assisted-disconnected-ui/src/**/*.{js,jsx,ts,tsx}',
    ],
    output: 'lib/{{language}}/{{namespace}}.json',
    defaultNS,
    nsSeparator: '~',
    keySeparator: false,
    contextSeparator: '_',
    extractFromComments: false,
    sort: true,
    defaultValue: (key, _ns, _lang, value) => (value || key).replace(/^ai:/, ''),
  },
  plugins: [requireAiPrefix()],
});
