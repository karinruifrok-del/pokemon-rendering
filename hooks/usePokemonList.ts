import { LIMIT } from './usePagination';
import { getPokemonList } from '@/services/pokemonGrid/getPokemonList';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export function usePokemonList(offset: number) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['pokemonList', offset],
    queryFn: () => getPokemonList(offset, LIMIT),
    /* pokemons won't change during session, so set it to infinity. This doen't cause a refetch, because the data is now not stale anymore in the cache.) */
    staleTime: Infinity,
  });

  if (isError) {
    console.error(error);
  }

  return {
    pokemonList: data?.pokemonList ?? [],
    totalCount: data?.totalCount ?? 0,
    loading: isLoading,
    error: isError
      ? 'Something went wrong with loading the Pokémons. Please try again.'
      : null,
  };
}
