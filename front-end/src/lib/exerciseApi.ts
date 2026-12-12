import { CURATED_EXERCISES } from '../data/exercisesData';
import { Exercise } from '../types/workout';
import { animationUrl } from './exerciseAnimation';

// In-memory client cache
const cache = new Map<string, Exercise[]>();
const singleExerciseCache = new Map<string, Exercise>();
let lastApiStatus = { source: 'local', apiKeyConfigured: false };

export function getExerciseApiStatus() {
  return lastApiStatus;
}

export async function fetchExercises(params: {
  q?: string;
  bodyPart?: string;
}): Promise<Exercise[]> {
  const query = (params.q || '').trim().toLowerCase();
  const bodyPart = (params.bodyPart || '').trim().toLowerCase();
  const cacheKey = `${query}|${bodyPart}`;

  if (cache.has(cacheKey)) {
    return cache.get(cacheKey)!;
  }

  // Static build: the catalog is the bundled curated dataset (no server / API key).
  let results = CURATED_EXERCISES;

  if (bodyPart && bodyPart !== 'all') {
    results = results.filter((item) => item.bodyPart.toLowerCase() === bodyPart);
  }

  if (query) {
    const terms = query.split(' ').filter(Boolean);
    results = results.filter((item) => {
      const searchable = `${item.name} ${item.bodyPart} ${item.target || ''} ${item.equipment || ''}`.toLowerCase();
      return terms.every((t) => searchable.includes(t));
    });
  }

  cache.set(cacheKey, results);
  results.forEach((item) => {
    if (item?.id) singleExerciseCache.set(item.id, item);
  });
  return results;
}

/**
 * Look up a detailed exercise by ID in the bundled dataset
 */
export async function fetchExerciseById(id: string): Promise<Exercise | null> {
  if (!id) return null;

  if (singleExerciseCache.has(id)) {
    return singleExerciseCache.get(id)!;
  }

  // Curated exercises lookup
  const match =
    CURATED_EXERCISES.find((e) => e.id === id) ||
    CURATED_EXERCISES.find((e) => e.id.toLowerCase() === id.toLowerCase()) ||
    CURATED_EXERCISES.find((e) => e.name.toLowerCase().includes(id.toLowerCase())) ||
    null;

  if (match) {
    const enriched = {
      ...match,
      gifUrl: animationUrl(match.id),
    };
    singleExerciseCache.set(id, enriched);
    return enriched;
  }

  return match;
}
