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
  AbilityList,
  AbilityBadge,
  BackLink,
} from '@/features/pokemonDetail/pokemonDetail.styles';
import { getTypeColor } from './pokemonTypeColors';
import mapBattleStats from '@/mappers/mapBattleStats';
import mapTypes from '@/mappers/mapTypes';
import mapAbilities from '@/mappers/mapAbilities';
import { BattleStats, PokemonWithTypes } from '@/types/pokemon.types';
import StatRow from '@/components/StatRow';

interface PokemonDetailsPageProps {
  pokemon: PokemonWithTypes;
}
export default function PokemonDetails({ pokemon }: PokemonDetailsPageProps) {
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
            <StatRow label="Height" value={`${pokemon.height / 10} m`} />
            <StatRow label="Weight" value={`${pokemon.weight / 10} kg`} />
          </DetailsSection>

          <DetailsSection>
            <SectionTitle>Battle Stats</SectionTitle>
            <StatRow label="Health" value={stats.hp} />
            <StatRow label="Power" value={stats.attack} />
            <StatRow label="Damage" value={stats.defence} />
            <StatRow label="Speed" value={stats.speed} />
            <StatRow label="Base Experience" value={stats.baseExperience} />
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
