import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import i18n from '../i18n';

export const useRouteTranslation = () => {
  const location = useLocation();
  const route = location.pathname.split('/')[1] || 'dashboard';

  const { t } = useTranslation();

  useEffect(() => {
    if (!i18n.hasResourceBundle(i18n.language, route)) {
      i18n.loadNamespaces(route);
    }
  }, [route]);

  const scopedT = (key: string, options?: any): string =>
    String(t(`${route}:${key}`, options));

  return scopedT;
};
