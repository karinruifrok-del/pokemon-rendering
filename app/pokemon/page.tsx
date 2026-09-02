"use client";
import { useState, useEffect } from 'react'

type Pokemon = {
    name: string;
    image: string;
};

export default function PokemonPage() {
    const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);

    useEffect(() => {
        async function fetchPokemon() {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
            if (!response.ok) {
                throw new Error('Failed to fetch Pokemon data');
            }
            const data = await response.json();

            /*Promise.all waits for all the async operations to complete*/
            const detailedPokemon = await Promise.all(
                /*loops over pokemonList (20) and fetch each pokemon's data and gets name and img from that data*/
                data.results.map(async (pokemon: { name: string; url: string }) => {
                    /*Request that Pokémon's full data*/
                    const res = await fetch(pokemon.url);
                    /*Parse the JSON response body into an object*/
                    const details = await res.json();
                    /*gets the name and image of each pokemon and returns it as an object*/
                    return {
                        name: details.name,
                        image: details.sprites.front_default,
                    };
                })
            );
            /*sets the 20 pokeomns with name and img to detailedPokemon*/
            setPokemonList(detailedPokemon);
        }
        /*runs when something in the fetch went wrong. This will log the error to the console*/
        fetchPokemon().catch((error) => {
            console.error('Error fetching Pokemon data:', error);
        });
    },);

    return (
        <div>
            <h1>Pokemons</h1>
            <ul>
                {pokemonList.map((pokemon) => (
                    /*key is required so that it helps track each list item(pokemon)*/
                    <li key={pokemon.name}>
                        <h2>{pokemon.name}</h2>
                        <img src={pokemon.image} alt={pokemon.name} />
                    </li>
                ))}
            </ul>
        </div>
    );
}   