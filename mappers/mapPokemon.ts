import { PokemonType } from "@/features/pokemon/types/pokemon.types";

function extractIdFromUrl(url: string): number {
    /* Extracts the Pokemon ID from the given URL. The URL is expected to be in the format: "https://pokeapi.co/api/v2/pokemon/{id}/" */
    /*I use a Regex: 
    \/pokemon\/ - matches /pokemon/ in the URL
    (\d+) - captures one or more digits (the Pokemon ID) in a group
    \/?$ - matches an optional trailing slash at the end of the URL
    */
    const match = url.match(/\/pokemon\/(\d+)\//);
    if (!match) {
        throw new Error(`Could not extract id from url: ${url}`);
    }
    return Number(match[1]);
}

export default function MapPokemon(pokemon: { name: string, url: string }): PokemonType {
    const id = extractIdFromUrl(pokemon.url)
    return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
    };
}