import { CURATED_EXERCISES } from '../data/exercisesData';
import { Exercise } from '../types/workout';
import { animationUrl } from './exerciseAnimation';
import { normalizeDigits, normalizePersianLetters } from './fa';
import { bodyPartLabel, equipmentLabel, muscleLabel } from './faLabels';

/** Search normalizer: lower-case, Persian letters/digits unified, ZWNJ removed (سه‌سر == سهسر). */
const norm = (s: string) =>
  normalizeDigits(normalizePersianLetters(s)).replace(/\u200c/g, '').toLowerCase();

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
  const query = norm((params.q || '').trim());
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
      // Search both the Persian display text and the original English keys.
      const searchable = norm(
        `${item.name} ${item.bodyPart} ${item.target || ''} ${item.equipment || ''} ` +
          `${bodyPartLabel(item.bodyPart)} ${muscleLabel(item.target)} ${equipmentLabel(item.equipment)}`,
      );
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
    CURATED_EXERCISES.find((e) => norm(e.name).includes(norm(id))) ||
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
