import styled from 'styled-components';
import Link from 'next/link';

export const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
  grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
  ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
  rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
  steel: '#B8B8D0', fairy: '#EE99AC',
};

export function getTypeColor(type: string) {
  return TYPE_COLORS[type] ?? '#A8A878';
}

export const PageLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

export const LeftColumn = styled.div<{ $accentColor: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1.2;
  background-color: #fff;
  border-radius: 12px;
  border-top: 8px solid ${({ $accentColor }) => $accentColor};
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    width: 344px;
  }
`;

export const RightColumn = styled.div`
  flex: 1.2;
  background-color: #fff;
  border-radius: 12px;
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    width: 344px;
  }
}
`;

export const Header = styled.header`
  text-align: center;
`;

export const PokemonName = styled.h1`
  font-size: 2.5rem;
  text-transform: capitalize;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

export const ImageWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

export const ImageBackground = styled.div<{ $color: string }>`
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background-color: ${({ $color }) => `${$color}33`};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1rem;
`;

export const TypeList = styled.ul`
  position: absolute;
  bottom: 0.5rem;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const TypeBadge = styled.li<{ $color: string }>`
  background-color: ${({ $color }) => $color};
  color: #fff;
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  margin: 0.2rem;
  text-transform: capitalize;
  font-weight: 600;
  font-size: 0.85rem;
`;

export const PokemonImage = styled.img`
  width: 280px;
  height: 280px;
  object-fit: contain;
`;

export const DetailsSection = styled.section`
  margin-bottom: 2rem;
`;

export const SectionTitle = styled.h2`
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #666;
  margin-bottom: 0.75rem;
`;

export const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
  font-size: 1rem;
  text-transform: capitalize;
`;

export const AbilityList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
`;

export const AbilityBadge = styled.li`
  background-color: #e0e0e0;
  border-radius: 999px;
  padding: 0.3rem 0.8rem;
  text-transform: capitalize;
  font-weight: 600;
  font-size: 0.85rem;
  color: #1a1a1a;
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #d32f2f;
  border: 1px solid #d32f2f;
  border-radius: 999px;
  padding: 0.4rem 1rem;
  font-weight: 600;
  font-size: 1.1rem;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
  margin: 2rem 0 0 6rem;
  cursor: pointer;

  &:hover {
    background-color: #d32f2f;
    color: #fff;
    cursor: pointer;
  }
`;

