/**
 * Icons that are not available on simpleicons.org.
 * `__COLOR__` is replaced with the logo color of the badge.
 */
const customIcons: Map<string, string> = new Map<string, string>([
  [
    "llm",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="__COLOR__"><g fill="none" stroke="__COLOR__" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2-3.500A8 8 0 1 1 21 12z"/></g><path d="M13 7l1.300 3.700L18 12l-3.700 1.300L13 17l-1.300-3.700L8 12l3.700-1.300z"/></g></svg>`,
  ],
  [
    "rag",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="__COLOR__"><g fill="none" stroke="__COLOR__" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 9V7l-5-5H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h5"/><path d="M12 2v6h6"/><circle cx="15.500" cy="15.500" r="3.500"/><path d="M18.200 18.200L21.500 21.500"/></g></g></svg>`,
  ],
  [
    "bedrock",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="__COLOR__"><g fill="none" stroke="__COLOR__" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></g></g></svg>`,
  ],
  [
    "powerbi",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="__COLOR__"><g fill="__COLOR__"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></g></g></svg>`,
  ],
  [
    "aws",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><g fill="__COLOR__"><path fill="__COLOR__" d="m109 26-6 1-4 2-3 4-1 4q-1 3 2 6 2 3 7 5l6 1 4 3 1 3-2 4-6 1-5-1-5-1h-1l-1-1-1 2v2l1 1 1 1 5 2 6 1 6-1q3-1 5-3l3-3 1-5-2-6q-2-3-6-4l-6-2-5-2-1-3q0-3 2-4l5-1 8 1 2 1 1-1v-4l-2-1-1-1h-3l-3-1zm-87 0L9 30l-1 1v2l1 2h1l1-1 5-1 5-1 6 2q3 1 2 7v3l-9-2q-6 0-10 4-4 3-4 8 0 6 3 9t8 3q8 0 13-6l1 2 2 2 1 1 1-1 3-1v-3l-1-3-1-3V40q0-7-3-10-4-4-11-4m19 1-1 1 1 2 10 33v1l2 1h4l1-1 1-2 7-27 6 28 1 1 2 1h3l2-1 1-1 10-33v-2l-1-1h-4l-1 1-1 1-7 29-7-29-1-1-2-1h-3l-2 1v1l-7 28-7-28-1-1-2-1zM22 47l4 1h3v6l-1 3-4 2-5 1q-3 1-4-2l-2-4 2-5zm96 26q-7 0-14 4-2 2 1 2c4 0 14-2 16 1 2 2-2 11-4 15q0 3 2 1c7-6 9-19 8-21zM2 76q-2 0-1 2a93 93 0 0 0 114 8q2-3-2-3A125 125 0 0 1 2 76"/></g></svg>`,
  ],
]);

/**
 * Returns the custom icon as a data URI, or the
 * original name if it is not a custom icon.
 */
export const resolveIcon = (name: string, color: string): string => {
  const svg = customIcons.get(name.toLowerCase());
  if (!svg) return name;

  const colored = svg.replaceAll("__COLOR__", color || "#333333");
  const base64 = Buffer.from(colored).toString("base64");
  return `data:image/svg+xml;base64,${base64}`;
};
