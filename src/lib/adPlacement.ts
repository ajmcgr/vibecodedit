/** Shuffle once when ads load, without mutating or duplicating the source slots. */
export function shuffleAds<T>(slots: readonly T[], random = Math.random): T[] {
  const shuffled = [...slots];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/** Include empty advertising slots in the shuffle, rather than appending them. */
export function createAdPlacements<T>(slots: readonly T[], count: number, random = Math.random): Array<T | null> {
  const items: Array<T | null> = slots.slice(0, count);
  while (items.length < count) items.push(null);
  return shuffleAds(items, random);
}

/** Insert empty ad cards into the first app slab without changing app order. */
export function mixAdPlaceholders<T>(products: readonly T[], count: number, choices: readonly number[]): Array<T | null> {
  if (!products.length) return [];
  const span = Math.min(16, products.length);
  const gaps = Array.from({ length: Math.max(1, span - 1) }, (_, i) => i + 1);
  const positions = new Map<number, number>();
  for (let i = 0; i < count; i++) {
    if (!gaps.length) gaps.push(...Array.from({ length: Math.max(1, span - 1) }, (_, j) => j + 1));
    const index = Math.min(gaps.length - 1, Math.floor((choices[i % choices.length] ?? 0) * gaps.length));
    const [gap] = gaps.splice(index, 1);
    positions.set(gap, (positions.get(gap) ?? 0) + 1);
  }
  const mixed: Array<T | null> = [];
  products.forEach((product, i) => {
    mixed.push(product);
    for (let j = 0; j < (positions.get(i + 1) ?? 0); j++) mixed.push(null);
  });
  return mixed;
}