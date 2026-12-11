import { describe, expect, test } from 'vitest';
import mapAbilities from './mapAbilities';

describe('mapAbilities', () => {
  test('retrieves the abillities from the data', () => {
    const abilities = {
      abilities: [
        { ability: { name: 'overgrow' } },
        { ability: { name: 'chlorophyll' } },
      ],
    };

    expect(mapAbilities(abilities)).toEqual(['overgrow', 'chlorophyll']);
  });

  test('returns an empty array if abillities are missing', () => {
    const abillities = {};

    expect(mapAbilities(abillities)).toEqual([]);
  });
});
