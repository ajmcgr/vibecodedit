import { describe, expect, it } from 'vitest';
import { createAdPlacements, mixAdPlaceholders, shuffleAds } from './adPlacement';

describe('random ad placement', () => {
  it('mixes placeholders between app cards without reordering or dropping apps', () => {
    const apps = Array.from({ length: 24 }, (_, i) => `App ${i}`);
    const mixed = mixAdPlaceholders(apps, 8, [0]);
    expect(mixed.filter(item => item !== null)).toEqual(apps);
    expect(mixed.filter(item => item === null)).toHaveLength(8);
    expect(mixed[0]).toBe('App 0');
    expect(mixed[1]).toBeNull();
    expect(mixed[2]).toBe('App 1');
    expect(mixed.slice(24)).toEqual(apps.slice(16));
    expect(mixAdPlaceholders(apps, 8, [0.99])).not.toEqual(mixed);
    expect(mixAdPlaceholders(apps, 8, [0])).toEqual(mixed);
  });

  it('keeps short feeds, no-ad feeds, and empty search results intact', () => {
    expect(mixAdPlaceholders([], 8, [0])).toEqual([]);
    expect(mixAdPlaceholders(['App'], 2, [0])).toEqual(['App', null, null]);
    expect(mixAdPlaceholders(['A', 'B'], 0, [0])).toEqual(['A', 'B']);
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