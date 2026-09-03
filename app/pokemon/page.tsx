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

export default function PokemonPage() {
    /*Destructures the values returned from the usePokemonList hook, including the list of Pokémon, loading state, current page, total pages, and functions to handle pagination*/
    const { pokemonList, loading, currentPage, totalPages, handleNext, handlePrevious } = usePokemonList();

    return (
        <div>
            <Title>Pokemon Page</Title>

            {loading ? (
                <p>Loading...</p>
            ) : (
                <>
                    <PokemonPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />

                    <PokemonGrid pokemonList={pokemonList} />

                    <PokemonPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onNext={handleNext}
                        onPrevious={handlePrevious}
                    />
                </>
            )}
        </div>
    );
}  