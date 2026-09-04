import { getPokemonDetails } from "@/app/services/getPokemonDetails";
import PokemonDetails from "@/features/pokemonDetail/PokemonDetails";

export default async function PokemonDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const pokemon = await getPokemonDetails(id);

    return <PokemonDetails pokemon={pokemon} />;
}
