import { useState, useEffect } from 'react'
import { PokemonType } from '../types/pokemon.types';
import { LIMIT } from './usePagination';
import { getPokemonList } from '../services/pokemonGrid/getPokemonList';

export function usePokemonList(offset: number, setTotalCount: (count: number) => void) {
    const [pokemonList, setPokemonList] = useState<PokemonType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchPokemon() {
            setLoading(true);
            setError(null);
            try {
                const { pokemonList, totalCount } = await getPokemonList(offset, LIMIT);
                setPokemonList(pokemonList);
                setTotalCount(totalCount);

                /*runs when something in the function went wrong. This will log the error to the console*/
            } catch (error) {
                console.error('Error fetching Pokemon data:', error);
                setError('Something went wrong loading the Pokémons. Please try again.');
            } finally {
                setLoading(false);
            }
        }

        fetchPokemon();
        /*triggers the useEffect when offset changes. This will fetch the next 20 pokemons when the user clicks the next button*/
    }, [offset]);

    return { pokemonList, loading, error };
}
