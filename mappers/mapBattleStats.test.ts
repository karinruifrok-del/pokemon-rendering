import { describe, expect, test } from 'vitest';
import mapBattleStats from './mapBattleStats';

describe('mapBattleStats', () => {
  test('recieves the battle stats from the data', () => {
    const pokemon = {
      stats: [
        { stat: { name: 'hp' }, base_stat: 45 },
        { stat: { name: 'attack' }, base_stat: 49 },
        { stat: { name: 'defense' }, base_stat: 49 },
        { stat: { name: 'speed' }, base_stat: 45 },
      ],
      base_experience: 64,
    };

    expect(mapBattleStats(pokemon)).toEqual({
      hp: 45,
      attack: 49,
      defence: 49,
      speed: 45,
      baseExperience: 64,
    });
  });

  test('returns an empty array if battle stats are missing', () => {
    const pokemon = {};

    expect(mapBattleStats(pokemon)).toEqual({
      hp: 0,
      attack: 0,
      defence: 0,
      speed: 0,
      baseExperience: undefined,
    });
  });
});
