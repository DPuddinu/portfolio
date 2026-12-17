export const projectCatalog = [
  { slug: 'puddu-scroll', stack: ['Rust', 'egui', 'eframe'] },
  { slug: 'puddu-desk', stack: ['Rust', 'GPUI'] },
  { slug: 'puddu-pic', stack: ['Next.js', 'React', 'Turso', 'R2'] },
  { slug: 'dario-puddinu-photographer', stack: ['Astro', 'React', 'Motion'] },
  { slug: 'rifugio-domo-mea', stack: ['Astro', 'Tailwind', 'TypeScript'] }
] as const;

export const projectArtIndex = (slug: string) => projectCatalog.findIndex((project) => project.slug === slug);
