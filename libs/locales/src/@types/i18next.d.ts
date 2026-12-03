import type Resources from './resources';

// TODO: Remove once we upgrade to i18next v26+, which adds the
// `strictInterpolationChecks: false` flag for exactly this purpose.
type WidenValues<T> = { [NS in keyof T]: { [K in keyof T[NS]]: string } };

declare module 'i18next' {
  interface CustomTypeOptions {
    enableSelector: false;
    defaultNS: 'translation';
    keySeparator: false;
    nsSeparator: '~';
    resources: WidenValues<Resources>;
  }
}
