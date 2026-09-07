export async function getPokemonDetails(id: string) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch details for pokemon with id ${id}`);
  }
  try {
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error(
      'Something went wrong with loading the details of the Pokémon. Please try again.',
    );
  }
}
