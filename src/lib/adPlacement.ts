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

/** Count apps, not ads, so additional advertising never tightens the spacing. */
export function mixAppFeed<T, S>(products: readonly T[], sponsors: readonly S[], showEmpty: boolean, choice: number) {
  const mixed: Array<{ type: 'app'; product: T } | { type: 'sponsor'; slot: S } | { type: 'placeholder' }> = [];
  const firstEmpty = 10 + Math.floor(choice * 5);
  const firstSponsor = 5 + Math.floor(choice * 3);
  products.forEach((product, i) => {
    mixed.push({ type: 'app', product });
    const apps = i + 1;
    if (apps >= firstSponsor && (apps - firstSponsor) % 12 === 0) {
      const slot = sponsors[(apps - firstSponsor) / 12];
      if (slot !== undefined) mixed.push({ type: 'sponsor', slot });
    }
    if (showEmpty && apps >= firstEmpty && (apps - firstEmpty) % 12 === 0) {
      mixed.push({ type: 'placeholder' });
    }
  });
  return mixed;
}