'use client';
import styled from 'styled-components';
import PokemonGrid from '../../features/pokemon/pokemonGrid/PokemonGrid';
import PokemonPagination from '../../features/pokemon/pokemonPagination/PokemonPagination';
import LoadingState from '@/components/LoadingState';
import ErrorState from '@/components/ErrorState';
import { usePagination } from '@/hooks/usePagination';
import { usePokemonList } from '@/hooks/usePokemonList';
import { useState } from 'react';

const Title = styled.h1`
  text-align: center;
  margin-top: 2rem;
  font-size: 2.5rem;
  color: #1a1a1a;
`;

export default function PokemonPage() {
  const [offset, setOffset] = useState(0);

  const { pokemonList, loading, error, totalCount } = usePokemonList(offset);

  const { currentPage, totalPages, handleNext, handlePrevious } = usePagination(
    offset,
    setOffset,
    totalCount,
  );

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;

  return (
    <div>
      <Title>Pokemon Page</Title>

      <PokemonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        handleNext={handleNext}
        handlePrevious={handlePrevious}
      />

      <PokemonGrid pokemonList={pokemonList} />

      <PokemonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        handleNext={handleNext}
        handlePrevious={handlePrevious}
      />
    </div>
  );
}
