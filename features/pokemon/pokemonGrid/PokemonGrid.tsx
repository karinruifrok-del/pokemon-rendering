import { PokemonType } from '../../../types/pokemon.types';
import {
  Grid,
  Card,
  PokemonImage,
  PokemonName,
  PageLayout,
  DetailLink,
} from './pokemonGrid.styles';

export default function PokemonGrid({
  pokemonList,
}: {
  pokemonList: PokemonType[];
}) {
  return (
    <PageLayout>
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
    </PageLayout>
  );
}
