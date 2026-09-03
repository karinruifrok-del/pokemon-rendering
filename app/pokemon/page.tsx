"use client";
import styled from 'styled-components';
import PokemonGrid from '../../features/pokemon/pokemonGrid/PokemonGrid';
import PokemonPagination from '@/features/pokemon/pokemonPagination/PokemonPagination';
import { usePokemonList } from '@/features/pokemon/hooks/usePokemonList';
import { usePagination } from '@/features/pokemon/hooks/usePagination';


const Title = styled.h1`
  text-align: center;
  margin-top: 2rem;
  font-size: 2.5rem;
  color: #1a1a1a;
`;

const Loading = styled.p`
  text-align: center;
  padding: 1.5rem;
  font-size: 1.5rem;
  color: #666;
`;

const ErrorMessage = styled.p`
  text-align: center;
  padding: 1.5rem;
  font-size: 1.5rem;
  color: red;
`;

export default function PokemonPage() {
    const { offset, setTotalCount, currentPage, totalPages, handleNext, handlePrevious } = usePagination();
    const { pokemonList, loading, error } = usePokemonList(offset, setTotalCount);

    return (
        <div>
            <Title>Pokemon Page</Title>

            <PokemonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                handleNext={handleNext}
                handlePrevious={handlePrevious}
            />

            {loading ? (
                <Loading>Loading...</Loading>
            ) : error ? (
                <ErrorMessage>{error}</ErrorMessage>
            ) : (
                <PokemonGrid pokemonList={pokemonList} />
            )}

            <PokemonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                handleNext={handleNext}
                handlePrevious={handlePrevious}
            />
        </div>
    );
}  