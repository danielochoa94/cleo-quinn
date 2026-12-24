const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes a root-relative path with the folder the site is served from. */
export const link = (path: string): string => base + path;
