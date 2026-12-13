export type HomeHeadingLevel = 1 | 2;

export interface HomeHeading {
  level: HomeHeadingLevel;
  text: string;
}

export interface HomeSection {
  id: string;
  heading?: HomeHeading;
}

export const HOME_SECTIONS: readonly HomeSection[] = [
  {
    id: 'hero',
    heading: { level: 1, text: 'Manggayu — Oleh-Oleh Mangga Asli Indramayu' },
  },
];

export function getHomeHeadings(): readonly HomeHeading[] {
  return HOME_SECTIONS.flatMap((section) => (section.heading ? [section.heading] : []));
}
