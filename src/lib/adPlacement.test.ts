import { describe, expect, it } from 'vitest';
import { shuffleAds } from './adPlacement';

describe('random ad placement', () => {
  it('changes placement based on randomness while preserving every ad exactly once', () => {
    const slots = ['Alpha', 'Beta', 'Gamma', 'Delta'];
    const shuffled = shuffleAds(slots, () => 0);
    expect(shuffled).toEqual(['Beta', 'Gamma', 'Delta', 'Alpha']);
    expect([...shuffled].sort()).toEqual([...slots].sort());
    expect(shuffleAds(slots, () => 0.99)).toEqual(slots);
    expect(slots).toEqual(['Alpha', 'Beta', 'Gamma', 'Delta']);
  });

  it('handles empty and single-ad inventories', () => {
    expect(shuffleAds([])).toEqual([]);
    expect(shuffleAds(['Alpha'])).toEqual(['Alpha']);
  });
});