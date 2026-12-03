export default function mapAbilities(pokemon: any): string[] {
  return (pokemon.abilities ?? []).map((ability: any) => ability.ability.name);
}
