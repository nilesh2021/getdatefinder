export const hreflangPairs = {
  germany: {
    en: "/germany",
    de: "/de",
  },
  fremdgehen69: {
    en: "/fremdgehen69-review",
    de: "/de/fremdgehen69-erfahrungen",
  },
  fuckfinder: {
    en: "/fuckfinder-review",
    de: "/de/fuckfinder-erfahrungen",
  },
  fetishpartner: {
    en: "/fetishpartner-review",
    de: "/de/fetishpartner-erfahrungen",
  },
} as const;

export function languageAlternates(enPath: string, dePath: string) {
  return {
    en: enPath,
    de: dePath,
    "x-default": enPath,
  };
}
