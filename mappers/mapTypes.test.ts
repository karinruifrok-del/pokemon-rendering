import { describe, expect, test } from 'vitest';
import mapTypes from './mapTypes';

describe('mapTypes', () => {
  test('retrieves the types from the data', () => {
    const pokemon = {
      types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
    };

    expect(mapTypes(pokemon)).toEqual(['grass', 'poison']);
  });

  test('returns an empty array if types are missing', () => {
    const types = {};

    expect(mapTypes(types)).toEqual([]);
  });
});
