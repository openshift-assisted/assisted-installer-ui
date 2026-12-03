// eslint-disable-next-line no-restricted-imports
import { useTranslation as useReactI18NextTranslation } from 'react-i18next';

export function useTranslation() {
  const namespace = process.env.TRANSLATION_NAMESPACE as 'translation' | undefined;
  return useReactI18NextTranslation(namespace);
}
