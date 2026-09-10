import { getPokemonDetails } from '@/services/pokemonDetails/getPokemonDetails';
import PokemonDetails from '@/features/pokemonDetail/PokemonDetails';
import { notFound } from 'next/navigation';

interface IdPageProps {
  params: Promise<{ id: string }>;
}

export default async function PokemonDetailsPage({ params }: IdPageProps) {
  const { id } = await params;
  const pokemon = await getPokemonDetails(id);
  if (!pokemon) {
    return notFound();
  }

  return <PokemonDetails pokemon={pokemon} />;
}
