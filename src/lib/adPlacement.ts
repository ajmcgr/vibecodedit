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