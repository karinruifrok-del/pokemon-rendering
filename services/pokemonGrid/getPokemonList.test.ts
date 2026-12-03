import { afterEach, describe, expect, test, vi } from 'vitest';
import { getPokemonList } from './getPokemonList';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getPokemonList', () => {
  test('calls fetch with the correct url and returns the data', async () => {
    // gives back a Promise
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          count: 1302,
          results: [
            { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
            { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' },
          ],
        }),
    });

    // fake fetch
    vi.stubGlobal('fetch', mockFetch);

    const result = await getPokemonList(0, 2);

    expect(mockFetch).toHaveBeenCalledWith(
      'https://pokeapi.co/api/v2/pokemon?limit=2&offset=0',
    );
    expect(result).toEqual({
      pokemonList: [
        {
          id: 1,
          name: 'bulbasaur',
          image:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
        },
        {
          id: 2,
          name: 'ivysaur',
          image:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png',
        },
      ],
      totalCount: 1302,
    });
  });

  test('Throws a specific error when response is not ok', async () => {
    // fake fetch
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
      }),
    );

    // checks if the right error is thrown
    await expect(getPokemonList(0, 2)).rejects.toThrow(
      'Failed to fetch Pokemon data',
    );
  });
});
