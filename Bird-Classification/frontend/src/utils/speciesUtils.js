import classNames from '../../../data/class_names.json';

/**
 * Removes Wikipedia-style headings like "== Heading ==" from text.
 */
export function cleanText(text) {
  if (!text || typeof text !== 'string') return text;
  return text.replace(/==.*?==\s*/g, '').trim();
}

/**
 * Normalizes a requested species name to the EXACT model class name.
 * E.g. 'Indian Roller' -> 'INDIAN ROLLER'
 */
export function normalizeSpecies(name) {
  if (!name) return "";
  
  // Remove extra spaces, uppercase
  const normalized = name.trim().toUpperCase().replace(/\s+/g, ' ');
  
  // Try exact match first
  if (classNames.includes(normalized)) {
    return normalized;
  }
  
  // Handle apostrophes and hyphens
  for (const c of classNames) {
    const cClean = c.replace(/['\-]/g, ' ');
    const nClean = normalized.replace(/['\-]/g, ' ');
    if (cClean === nClean) {
      return c;
    }
  }
  
  return normalized;
}

/**
 * Returns the Title Cased display name.
 * E.g. 'INDIAN ROLLER' -> 'Indian Roller'
 */
export function getDisplayName(name) {
  const normalized = normalizeSpecies(name);
  if (!normalized) return "";
  return normalized.split(' ').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join(' ');
}

/**
 * Returns the URL-safe slug.
 * E.g. 'INDIAN ROLLER' -> 'indian-roller'
 */
export function getSlug(name) {
  const normalized = normalizeSpecies(name);
  if (!normalized) return "";
  return normalized.replace(/\s+/g, '-').toLowerCase();
}
