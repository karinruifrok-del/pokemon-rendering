import { getPokemonDetails } from '@/services/getPokemonDetails';
import PokemonDetails from '@/features/pokemonDetail/PokemonDetails';
import { Suspense } from 'react';
import LoadingState from '@/components/LoadingState';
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

  return (
    <Suspense fallback={<LoadingState />}>
      <PokemonDetails pokemon={pokemon} />
    </Suspense>
  );
}
