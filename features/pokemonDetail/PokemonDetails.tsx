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
  BackLink,
} from '@/features/pokemonDetail/pokemonDetail.styles';
import { BattleStats } from '../pokemon/types/pokemon.types';
import mapBattleStats from '@/app/mappers/mapBattleStats';

export default function PokemonDetails({ pokemon }: { pokemon: any }) {
  /*set this function in a seperate file?*/
  const stats: BattleStats = mapBattleStats(pokemon);
  const primaryColor = getTypeColor(pokemon.types[0].type.name);

  return (
    <>
      <BackLink href="/pokemon">← Back</BackLink>

      <PageLayout>
        <LeftColumn $accentColor={primaryColor}>
          <Header>
            <PokemonName>{pokemon.name}</PokemonName>
          </Header>
          <ImageWrapper>
            <ImageBackground $color={primaryColor}>
              <PokemonImage
                src={pokemon.sprites.front_default}
                alt={`${pokemon.name} front sprite`}
              />
            </ImageBackground>
            <TypeList>
              {pokemon.types.map((type: any) => (
                <TypeBadge
                  key={type.type.name}
                  $color={getTypeColor(type.type.name)}
                >
                  {type.type.name}
                </TypeBadge>
              ))}
            </TypeList>
          </ImageWrapper>
        </LeftColumn>
        <RightColumn>
          <DetailsSection>
            <SectionTitle>Physical</SectionTitle>
            <StatRow>
              <span>Height</span>
              <span>{pokemon.height / 10} m</span>
            </StatRow>
            <StatRow>
              <span>Weight</span>
              <span>{pokemon.weight / 10} kg</span>
            </StatRow>
          </DetailsSection>

          <DetailsSection>
            <SectionTitle>Battle Stats</SectionTitle>
            <StatRow>
              <span>Health</span>
              <span>{stats.hp}</span>
            </StatRow>
            <StatRow>
              <span>Power</span>
              <span>{stats.attack}</span>
            </StatRow>
            <StatRow>
              <span>Damage</span>
              <span>{stats.defence}</span>
            </StatRow>
            <StatRow>
              <span>Speed</span>
              <span>{stats.speed}</span>
            </StatRow>
            <StatRow>
              <span>Base Experience</span>
              <span>{pokemon.base_experience}</span>
            </StatRow>
          </DetailsSection>

          <DetailsSection>
            <SectionTitle>Abilities</SectionTitle>
            <AbilityList>
              {pokemon.abilities.map((ability: any) => (
                <AbilityBadge key={ability.ability.name}>
                  {ability.ability.name}
                </AbilityBadge>
              ))}
            </AbilityList>
          </DetailsSection>
        </RightColumn>
      </PageLayout>
    </>
  );
}
