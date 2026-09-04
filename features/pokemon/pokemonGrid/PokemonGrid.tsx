import { Pokemon } from "../types/pokemon.types";
import { Grid, Card, PokemonImage, PokemonName, DetailLink } from "./pokemonGrid.styles";

export default function PokemonGrid({ pokemonList }: { pokemonList: Pokemon[] }) {
    return (
        <Grid>
            {pokemonList.map((pokemon) => (
                <DetailLink key={pokemon.id} href={`/pokemon/${pokemon.id}`}>
                    <Card key={pokemon.id}>
                        <PokemonImage src={pokemon.image} alt={pokemon.name} />
                        <PokemonName>{pokemon.name}</PokemonName>
                    </Card>
                </DetailLink>
            ))}
        </Grid>
    );
}