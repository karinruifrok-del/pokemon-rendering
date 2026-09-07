import styled from 'styled-components';
import Link from 'next/link';

export const PageLayout = styled.div`
  gap: 3rem;
  max-width: 1480px;
  margin: 0 auto;
  padding: 0 2rem;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding: 2rem;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Card = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #e0e0e0;
  border: none;
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  cursor: pointer;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

export const PokemonImage = styled.img`
  width: 150px;
  height: 150px;
  object-fit: contain;
`;

export const PokemonName = styled.p`
  margin-top: 0.5rem;
  font-weight: 600;
  text-transform: capitalize;
  color: #1a1a1a;
  font-size: 1.3rem;
`;

export const DetailLink = styled(Link)`
  text-decoration: none;
  display: contents;
`;
