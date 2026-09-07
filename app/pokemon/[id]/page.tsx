import { getPokemonDetails } from '@/app/services/getPokemonDetails';
import PokemonDetails from '@/features/pokemonDetail/PokemonDetails';
import { Suspense } from 'react';
import LoadingState from '@/components/LoadingState';
import { notFound } from 'next/navigation';

export default async function PokemonDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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
