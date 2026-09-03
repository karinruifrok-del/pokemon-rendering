import { useState, useEffect } from 'react'
import { Pokemon } from '../types/pokemon.types';

const LIMIT = 20; // Number of Pokémon to fetch for each page

export function usePokemonList() {
    const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    /*Tracks which page you are on*/
    const [offset, setOffset] = useState(0);
    /*total pokemons in API*/
    const [totalCount, setTotalCount] = useState(0);

    useEffect(() => {
        async function fetchPokemon() {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch Pokemon data');
                }
                const data = await response.json();
                setTotalCount(data.count);


                async function fetchPokemonDetails(pokemon: { name: string; url: string }) {
                    /*Request that Pokémon's full data*/
                    const result = await fetch(pokemon.url);
                    if (!result.ok) {
                        throw new Error(`Failed to fetch data for ${pokemon.name}`);
                    }
                    /*Parse the JSON response body into an object*/
                    const details = await result.json();
                    /*gets the name and image of each pokemon and returns it as an object*/
                    return {
                        id: details.id,
                        name: pokemon.name,
                        image: details.sprites.front_default,
                    };
                }

                /*Promise.all bundles all 20 promises and waits for them. Total fetch time is reduced*/
                const detailedPokemon = await Promise.all(
                    /*loops over pokemonList (20) and fetch each pokemon's data and gets name and img from that data*/
                    data.results.map(fetchPokemonDetails)
                );

                /*sets the 20 pokeomns with name and img to detailedPokemon*/
                setPokemonList(detailedPokemon);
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

    /*Calculates the current page and total pages based on the offset and total count of Pokémon*/
    const currentPage = offset / LIMIT + 1;
    /*Calculates the total number of pages based on the total count of Pokémon and the limit per page. rounds up, so we don't miss any Pokémon on for example the last page*/
    const totalPages = Math.ceil(totalCount / LIMIT);

    const handleNext = () => {
        if (offset + LIMIT < totalCount) setOffset(offset + LIMIT);
    };

    const handlePrevious = () => {
        if (offset - LIMIT >= 0) setOffset(offset - LIMIT);
    };

    return { pokemonList, loading, error, currentPage, totalPages, handleNext, handlePrevious };
}
