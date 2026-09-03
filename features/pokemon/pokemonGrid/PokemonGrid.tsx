import Link from "next/link";
import { Pokemon } from "../types/pokemon.types";
import { Grid, Card, PokemonImage, PokemonName } from "./pokemonGrid.styles";

export default function PokemonGrid({ pokemonList }: { pokemonList: Pokemon[] }) {
    return (
        <Grid>
            {pokemonList.map((pokemon) => (
                <Card key={pokemon.id}>
                    <PokemonImage src={pokemon.image} alt={pokemon.name} />
                    <PokemonName>{pokemon.name}</PokemonName>
                </Card>
            ))}
        </Grid>
    );
}