"use client";
import styled from 'styled-components';
import PokemonGrid from '../../features/pokemon/pokemonGrid/PokemonGrid';
import PokemonPagination from '@/features/pokemon/pokemonPagination/PokemonPagination';
import { usePokemonList } from '@/features/pokemon/hooks/usePokemonList';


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
    /*Destructures the values returned from the usePokemonList hook, including the list of Pokémon, loading state, current page, total pages, and functions to handle pagination*/
    const { pokemonList, loading, error, currentPage, totalPages, handleNext, handlePrevious } = usePokemonList();

    const onNext = () => {
        handleNext();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onPrevious = () => {
        handlePrevious();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div>
            <Title>Pokemon Page</Title>

            <PokemonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onNext={onNext}
                onPrevious={onPrevious}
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
                onNext={onNext}
                onPrevious={onPrevious}
            />
        </div>
    );
}  