import { describe, expect, test } from 'vitest';
import MapPokemon from './mapPokemon';

describe('mapPokemon', () => {
  test('extracts id, name and image from valid pokemon list item', () => {
    const pokemon = {
      name: 'bulbasaur',
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
    };

    expect(MapPokemon(pokemon)).toEqual({
      id: 1,
      name: 'bulbasaur',
      image:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
    });
  });

  test('throws error when the url does not contain a valid id', () => {
    const pokemon = {
      name: 'bulbasaur',
      url: 'https://pokeapi.co/api/v2/not-valid-url',
    };

    expect(() => MapPokemon(pokemon)).toThrow();
  });
});
