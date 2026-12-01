import { getCollection, type CollectionEntry } from 'astro:content';

export async function getExamProse(
  exam: string,
  page: string,
  lang: 'en' | 'hi' = 'en',
): Promise<CollectionEntry<'examPages'> | undefined> {
  const entries = await getCollection('examPages');
  return entries.find(
    (e) => e.data.exam === exam && e.data.page === page && e.data.lang === lang,
  );
}
