import { Pokemon } from "../types/pokemon.types";
import { Grid, Card, PokemonImage, PokemonName, PageLayout } from "./pokemonGrid.styles";

export default function PokemonGrid({ pokemonList }: { pokemonList: Pokemon[] }) {
    return (
        <PageLayout>
            <Grid>
                {pokemonList.map((pokemon) => (
                    <Card key={pokemon.id}>
                        <PokemonImage src={pokemon.image} alt={pokemon.name} />
                        <PokemonName>{pokemon.name}</PokemonName>
                    </Card>
                ))}
           </ Grid> 
        </PageLayout>
    );
}