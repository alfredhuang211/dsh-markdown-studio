/** Article-wide h2 decorations to append after the selected theme CSS. */
export const HEADING_PATTERNS = [
  {
    id: 'flags',
    name: '彩旗',
    css: `#mdstudio h2 { padding: 0.4em 0.65em; border: 0; border-left: 6px solid #a52c48; border-bottom: 2px solid #a52c48; text-align: left; }
#mdstudio h2 .mdstudio-heading-prefix { display: inline-block; width: auto; margin: 0 0.5em 0 0; padding: 0.1em 0.45em; background-color: #a52c48; color: #ffffff; font-size: 0.8em; line-height: 1.5; letter-spacing: 0; vertical-align: middle; }
#mdstudio h2 .mdstudio-heading-content { display: inline; }`,
  },
  {
    id: 'track',
    name: '跑道',
    css: `#mdstudio h2 { padding: 0.4em 0.75em; border: 2px solid #225c77; border-radius: 2em; text-align: left; }
#mdstudio h2 .mdstudio-heading-prefix { display: inline-block; width: auto; margin: 0 0.5em 0 0; padding: 0; color: #225c77; font-size: 0.8em; line-height: 1.5; letter-spacing: 0; vertical-align: middle; }
#mdstudio h2 .mdstudio-heading-content { display: inline; }`,
  },
  {
    id: 'medal',
    name: '奖牌',
    css: `#mdstudio h2 { padding: 0.4em 0.75em; border: 2px solid #805900; border-radius: 1em; text-align: left; }
#mdstudio h2 .mdstudio-heading-prefix { display: inline-block; width: auto; margin: 0 0.5em 0 0; padding: 0.15em 0.45em; border: 2px solid #805900; border-radius: 50%; color: #684800; font-size: 0.8em; line-height: 1.5; letter-spacing: 0; vertical-align: middle; }
#mdstudio h2 .mdstudio-heading-content { display: inline; }`,
  },
] as const;

export type HeadingPatternId = 'none' | (typeof HEADING_PATTERNS)[number]['id'];

export function isHeadingPatternId(id: unknown): id is HeadingPatternId {
  return id === 'none' || HEADING_PATTERNS.some((pattern) => pattern.id === id);
}

/** Returns an empty overlay for an unknown or disabled pattern. */
export function getHeadingPatternCss(id: string): string {
  const pattern = HEADING_PATTERNS.find((item) => item.id === id);
  if (!pattern) return '';
  return `#mdstudio { counter-reset: mdstudio-h2; }
#mdstudio h2 { counter-increment: mdstudio-h2; background: transparent; border-radius: 0; letter-spacing: 0; }
#mdstudio h2 .mdstudio-heading-prefix { background: transparent; border: 0; border-radius: 0; }
#mdstudio h2 .mdstudio-heading-prefix::before { content: counter(mdstudio-h2, decimal-leading-zero); }
#mdstudio h2 .mdstudio-heading-suffix { display: none; }
#mdstudio h2 .mdstudio-heading-suffix::after { content: none; }
${pattern.css}`;
}
