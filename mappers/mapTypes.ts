export default function mapTypes(pokemon: any): string[] {
  return (pokemon.types ?? []).map((type: any) => type.type.name);
}
