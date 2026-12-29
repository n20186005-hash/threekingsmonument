import type { Lang } from '../i18n/ui';

// Outbound links only. The forecast is published by the Thai Meteorological Department.
export const forecastUrl = (lang: Lang) =>
  lang === 'th'
    ? 'https://tmd.go.th/weather/province/chiang-mai'
    : 'https://tmd.go.th/en/weather/province/chiang-mai';
