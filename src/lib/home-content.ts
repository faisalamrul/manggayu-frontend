export interface HomeHeading {
  level: 1;
  text: string;
}

export const HOME_H1 = 'Manggayu — Oleh-Oleh Mangga Asli Indramayu';

export function getHomeHeadings(): readonly HomeHeading[] {
  return [{ level: 1, text: HOME_H1 }];
}
