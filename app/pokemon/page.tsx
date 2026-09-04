"use client";
import styled from 'styled-components';
import PokemonGrid from '../../features/pokemon/pokemonGrid/PokemonGrid';
import PokemonPagination from '@/features/pokemon/pokemonPagination/PokemonPagination';
import { usePokemonList } from '@/features/pokemon/hooks/usePokemonList';
import { usePagination } from '@/features/pokemon/hooks/usePagination';
import LoadingState from '@/components/LoadingState';
import ErrorState from '@/components/ErrorState';

const Title = styled.h1`
  text-align: center;
  margin-top: 2rem;
  font-size: 2.5rem;
  color: #1a1a1a;
`;

export default function PokemonPage() {
    const { offset, setTotalCount, currentPage, totalPages, handleNext, handlePrevious } = usePagination();
    const { pokemonList, loading, error } = usePokemonList(offset, setTotalCount);

    if (loading) return (<LoadingState />)
    if (error) return (<ErrorState error={error} />)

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