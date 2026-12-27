import { describe, expect, it } from 'vitest';
import { createAdPlacements, mixAppFeed, shuffleAds } from './adPlacement';

describe('random ad placement', () => {
  it('spaces placeholders by 12 actual apps and preserves latest-added app order', () => {
    const apps = Array.from({ length: 48 }, (_, i) => `App ${i}`);
    const mixed = mixAppFeed(apps, ['Sponsor A', 'Sponsor B'], true, 0);
    expect(mixed.filter(item => item.type === 'app').map(item => item.product)).toEqual(apps);
    let appCount = 0;
    const positions: number[] = [];
    mixed.forEach(item => {
      if (item.type === 'app') appCount++;
      if (item.type === 'placeholder') positions.push(appCount);
    });
    expect(positions).toEqual([10, 22, 34, 46]);
    expect(mixAppFeed(apps, [], true, 0.99)).not.toEqual(mixAppFeed(apps, [], true, 0));
    expect(mixAppFeed(apps.slice(0, 16), ['Sponsor A', 'Sponsor B'], true, 0)).toEqual(mixed.slice(0, 18));
  });

  it('inserts actual sponsors into app cards rather than occupying the first row', () => {
    const apps = Array.from({ length: 40 }, (_, i) => i);
    const mixed = mixAppFeed(apps, ['A', 'B', 'C'], false, 0);
    expect(mixed.slice(0, 4).every(item => item.type === 'app')).toBe(true);
    expect(mixed[5]).toEqual({ type: 'sponsor', slot: 'A' });
    expect(mixed.filter(item => item.type === 'sponsor').map(item => item.slot)).toEqual(['A', 'B', 'C']);
    expect(mixed.filter(item => item.type === 'placeholder')).toHaveLength(0);
    expect(mixAppFeed([], ['A'], true, 0)).toEqual([]);
    expect(mixAppFeed(['App'], [], true, 0)).toEqual([{ type: 'app', product: 'App' }]);
  });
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

  it('randomizes empty slots among advertisers while keeping eight placements', () => {
    const ads = ['Alpha', 'Beta', 'Gamma'];
    const placements = createAdPlacements(ads, 8, () => 0);
    expect(placements).toEqual(['Beta', 'Gamma', null, null, null, null, null, 'Alpha']);
    expect(placements.filter(Boolean).sort()).toEqual([...ads].sort());
    expect(placements.filter(slot => slot === null)).toHaveLength(5);
    expect(createAdPlacements(ads, 8, () => 0.99)).not.toEqual(placements);
    expect(ads).toEqual(['Alpha', 'Beta', 'Gamma']);
  });

  it('preserves a mobile buy-ad slot and handles empty or full inventories', () => {
    expect(createAdPlacements(['Alpha', 'Beta'], 3, () => 0)).toEqual(['Beta', null, 'Alpha']);
    expect(createAdPlacements([], 8)).toEqual(Array(8).fill(null));
    expect(createAdPlacements(['Alpha', 'Beta'], 2, () => 0)).toEqual(['Beta', 'Alpha']);
  });
});