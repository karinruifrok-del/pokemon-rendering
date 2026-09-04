import { getPokemonDetails } from "@/features/pokemon/pokemonDetail/getPokemonDetails";

export default async function PokemonDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const pokemon = await getPokemonDetails(id);

    const getStat = (name: string) =>
        pokemon.stats.find((stat: any) => stat.stat.name === name)?.base_stat ?? 0;

    return (
        <>
            <header>
                <p>{pokemon.name}</p>
            </header>
            <img src={pokemon.sprites.front_default} alt={`${pokemon.name} front sprite`} />
            <ul>
                {pokemon.types.map((type: any) => (
                    <li key={type.type.name}>
                        {type.type.name}
                    </li>
                ))}
            </ul>
            <section>
                <h1>Physical</h1>
                <div><span>Height</span><span>{pokemon.height / 10} m</span></div>
                <div><span>Weight</span><span>{pokemon.weight / 10} kg</span></div>
            </section>

            <section>
                <h1>Battle Stats</h1>
                <div><span>Health</span><span>{getStat('hp')}</span></div>
                <div><span>Power</span><span>{getStat('attack')}</span></div>
                <div><span>Damage</span><span>{getStat('defense')}</span></div>
                <div><span>Speed</span><span>{getStat('speed')}</span></div>
                <div><span>Base Experience</span><span>{pokemon.base_experience}</span></div>
            </section>

            <section>
                <h1>Abilities</h1>
                <div>
                    {pokemon.abilities.map((ability: any) => (
                        <div key={ability.ability.name}>
                            {ability.ability.name}
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
