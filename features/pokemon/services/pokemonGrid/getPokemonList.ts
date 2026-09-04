import { PokemonType } from '../../types/pokemon.types';
import { getPokemonDetails } from './getPokemonDetails';

type PokemonListResultType = {
    pokemonList: PokemonType[];
    totalCount: number;
};

/* This function fetches a list of Pokémon from the PokeAPI based on the provided offset and limit. It returns an object containing the list of Pokémon with their details and the total count of Pokémon available in the API.*/
export async function getPokemonList(offset: number, limit: number): Promise<PokemonListResultType> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
        throw new Error('Failed to fetch Pokemon data');
    }
    const data = await response.json();

    const pokemonList = await Promise.all(data.results.map(getPokemonDetails));

    return { pokemonList, totalCount: data.count };
}
