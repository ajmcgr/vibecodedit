/** Shuffle once when ads load, without mutating or duplicating the source slots. */
export function shuffleAds<T>(slots: readonly T[], random = Math.random): T[] {
  const shuffled = [...slots];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}