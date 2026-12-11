// Artykuły poradnika: pliki .md w src/content/poradnik/.
// draft: true = szkic – strona artykułu istnieje (do podglądu), ale jest ukryta przed
// Google, nie ma jej w menu, na liście ani w mapie strony. Po zatwierdzeniu zmień na false.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const poradnik = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/poradnik' }),
  schema: z.object({
    tytul: z.string(),
    opis: z.string(),
    data: z.coerce.date(),
    draft: z.boolean().default(true),
    wstep: z.string(),
  }),
});

export const collections = { poradnik };
