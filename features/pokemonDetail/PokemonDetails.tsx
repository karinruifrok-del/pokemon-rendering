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
  DetailsSection,
  SectionTitle,
  StatRow,
  AbilityList,
  AbilityBadge,
  BackLink,
} from '@/features/pokemonDetail/pokemonDetail.styles';
import { getTypeColor } from './pokemonTypeColors';
import mapBattleStats from '@/mappers/mapBattleStats';
import mapTypes from '@/mappers/mapTypes';
import mapAbilities from '@/mappers/mapAbilities';
import { BattleStats, PokemonWithTypes } from '@/types/pokemon.types';

export default function PokemonDetails({
  pokemon,
}: {
  pokemon: PokemonWithTypes;
}) {
  const types = mapTypes(pokemon);
  const stats: BattleStats = mapBattleStats(pokemon);
  const abilities = mapAbilities(pokemon);
  const primaryColor = getTypeColor(pokemon.types[0]);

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
              {types.map((typeName) => (
                <TypeBadge key={typeName} $color={getTypeColor(typeName)}>
                  {typeName}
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
              {abilities.map((abilityName) => (
                <AbilityBadge key={abilityName}>{abilityName}</AbilityBadge>
              ))}
            </AbilityList>
          </DetailsSection>
        </RightColumn>
      </PageLayout>
    </>
  );
}
