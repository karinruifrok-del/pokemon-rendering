import { LIMIT } from './usePagination';
import { getPokemonList } from '@/services/pokemonGrid/getPokemonList';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

export function usePokemonList(
  offset: number,
  setTotalCount: (count: number) => void,
) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['pokemonList', offset],
    queryFn: () => getPokemonList(offset, LIMIT),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (data) {
      setTotalCount(data.totalCount);
    }
  }, [data, setTotalCount]);

  return {
    pokemonList: data?.pokemonList ?? [],
    loading: isLoading,
    error: isError
      ? 'Something went wrong with loading the Pokémons. Please try again.'
      : null,
  };
}
