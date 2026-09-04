import { getPokemonDetails } from "@/features/pokemon/pokemonDetail/getPokemonDetails";
import {
    PageLayout,
    LeftColumn,
    RightColumn,
    Header,
    PokemonName,
    ImageWrapper,
    ImageBackground,
    PokemonImage,
    TypeList,
    TypeBadge,
    getTypeColor,
    DetailsSection,
    SectionTitle,
    StatRow,
    AbilityList,
    AbilityBadge,
} from "@/features/pokemon/pokemonDetail/pokemonDetail.styles";

export default async function PokemonDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const pokemon = await getPokemonDetails(id);

    const getStat = (name: string) =>
        pokemon.stats.find((stat: any) => stat.stat.name === name)?.base_stat ?? 0;

    const primaryColor = getTypeColor(pokemon.types[0].type.name);

    return (
        <>
            <PageLayout>
                <LeftColumn $accentColor={primaryColor}>
                    <Header>
                        <PokemonName>{pokemon.name}</PokemonName>
                    </Header>
                    <ImageWrapper>
                        <ImageBackground $color={primaryColor}>
                            <PokemonImage src={pokemon.sprites.front_default} alt={`${pokemon.name} front sprite`} />
                        </ImageBackground>
                        <TypeList>
                            {pokemon.types.map((type: any) => (
                                <TypeBadge key={type.type.name} $color={getTypeColor(type.type.name)}>
                                    {type.type.name}
                                </TypeBadge>
                            ))}
                        </TypeList>
                    </ImageWrapper>
                </LeftColumn>
                <RightColumn>
                    <DetailsSection>
                        <SectionTitle>Physical</SectionTitle>
                        <StatRow><span>Height</span><span>{pokemon.height / 10} m</span></StatRow>
                        <StatRow><span>Weight</span><span>{pokemon.weight / 10} kg</span></StatRow>
                    </DetailsSection>

                    <DetailsSection>
                        <SectionTitle>Battle Stats</SectionTitle>
                        <StatRow><span>Health</span><span>{getStat('hp')}</span></StatRow>
                        <StatRow><span>Power</span><span>{getStat('attack')}</span></StatRow>
                        <StatRow><span>Damage</span><span>{getStat('defense')}</span></StatRow>
                        <StatRow><span>Speed</span><span>{getStat('speed')}</span></StatRow>2
                        <StatRow><span>Base Experience</span><span>{pokemon.base_experience}</span></StatRow>
                    </DetailsSection>

                    <DetailsSection>
                        <SectionTitle>Abilities</SectionTitle>
                        <AbilityList>
                            {pokemon.abilities.map((ability: any) => (
                                <AbilityBadge key={ability.ability.name}>{ability.ability.name}</AbilityBadge>
                            ))}
                        </AbilityList>
                    </DetailsSection>
                </RightColumn>
            </PageLayout>
        </>
    );
}
