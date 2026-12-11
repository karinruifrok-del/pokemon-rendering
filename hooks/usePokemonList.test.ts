import { useQuery } from '@tanstack/react-query';
import { describe, expect, test, vi } from 'vitest';
import { usePokemonList } from './usePokemonList';
import { renderHook } from '@testing-library/react';

vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(),
}));

describe('usePokemonList', () => {
  test('returns loading state while the query is pending', () => {
    vi.mocked(useQuery).mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as any);

    const { result } = renderHook(() => usePokemonList(1));

    expect(result.current.loading).toBe(true);
    expect(result.current.pokemonList).toEqual([]);
    expect(result.current.totalCount).toBe(0);
  });

  test('returns data when the query is succesfull', () => {
    vi.mocked(useQuery).mockReturnValue({
      data: {
        pokemonList: [
          {
            id: 1,
            name: 'bulbasaur',
            image: 'https://example.com/bulbasaur.png',
          },
        ],
        totalCount: 1630,
      },
      isLoading: false,
      isError: false,
    } as any);

    const { result } = renderHook(() => usePokemonList(1));

    expect(result.current.pokemonList).toEqual([
      {
        id: 1,
        name: 'bulbasaur',
        image: 'https://example.com/bulbasaur.png',
      },
    ]);
    expect(result.current.error).toBeNull();
    expect(result.current.totalCount).toBe(1630);
  });

  test('returns a error if query fails', () => {
    // looks into the console.error function and makes sure that the error isnt logged in console
    vi.spyOn(console, 'error').mockImplementation(() => {});

    vi.mocked(useQuery).mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as any);

    const { result } = renderHook(() => usePokemonList(1));

    expect(result.current.pokemonList).toEqual([]);
    expect(result.current.error).toBe(
      'Something went wrong with loading the Pokémons. Please try again.',
    );
    expect(result.current.totalCount).toBe(0);
  });
});
