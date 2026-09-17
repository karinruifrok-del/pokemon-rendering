import { afterEach, describe, expect, test, vi } from 'vitest';
import { getPokemonDetails } from './getPokemonDetails';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getPokemonDetails', () => {
  test('calls fetch with the correct url and returns the data', async () => {
    // gives back a Promise
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          name: 'bulbasaur',
          image: 'https://example.com/bulbasaur.png',
        }),
    });

    // replaces the real fetch by a fake version
    vi.stubGlobal('fetch', mockFetch);

    // uses fake fetch in function
    const result = await getPokemonDetails('1');

    expect(mockFetch).toHaveBeenCalledWith(
      'https://pokeapi.co/api/v2/pokemon/1',
    );
    expect(result).toEqual({
      name: 'bulbasaur',
      image: 'https://example.com/bulbasaur.png',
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
    await expect(getPokemonDetails('1')).rejects.toThrow(
      'Failed to fetch details for pokemon with id 1',
    );
  });

  test('Throws generic error and logs when json body is invalid', async () => {
    // looks into the console.error function and makes sure that the error isnt logged in console
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // fake fetch with invalid JSON body
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.reject(new Error('Invalid JSON')),
      }),
    );

    // checks if right error is thrown
    await expect(getPokemonDetails('1')).rejects.toThrow(
      'Something went wrong with loading the details of the Pokémon. Please try again.',
    );

    // checks if console.error(error) is called
    expect(consoleSpy).toHaveBeenCalled();
  });
});
