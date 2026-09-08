import { LIMIT } from './usePagination';
import { getPokemonList } from '@/services/pokemonGrid/getPokemonList';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export function usePokemonList(offset: number) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['pokemonList', offset],
    queryFn: () => getPokemonList(offset, LIMIT),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {}, [data]);

  return {
    pokemonList: data?.pokemonList ?? [],
    totalCount: data?.totalCount ?? 0,
    loading: isLoading,
    error: isError
      ? 'Something went wrong with loading the Pokémons. Please try again.'
      : null,
  };
}
