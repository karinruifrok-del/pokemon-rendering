import { describe, expect, test } from 'vitest';
import PokemonDetails from './PokemonDetails';
import { render, screen } from '@testing-library/react';

const pokemon = {
  name: 'bulbasaur',
  height: 7,
  weight: 69,
  sprites: {
    front_default: 'https://example.com/bulbasaur.png',
  },
  types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
  abilities: [
    { ability: { name: 'overgrow' } },
    { ability: { name: 'chlorophyll' } },
  ],
  stats: [
    { stat: { name: 'hp' }, base_stat: 45 },
    { stat: { name: 'attack' }, base_stat: 49 },
    { stat: { name: 'defense' }, base_stat: 49 },
    { stat: { name: 'speed' }, base_stat: 45 },
  ],
  base_experience: 64,
};

describe('PokemonDetails', () => {
  test('renders the LeftColumn content (name, sprites, types)', () => {
    render(<PokemonDetails pokemon={pokemon as any} />);

    const image = screen.getByAltText('bulbasaur front sprite');

    expect(screen.getByText('bulbasaur')).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://example.com/bulbasaur.png');
    expect(screen.getByText('grass')).toBeInTheDocument();
    expect(screen.getByText('poison')).toBeInTheDocument();
  });

  test('renders the RightColumn content (height, weight, stats, base_experience, abilities)', () => {
    render(<PokemonDetails pokemon={pokemon as any} />);

    expect(screen.getByText('0.7 m')).toBeInTheDocument();
    expect(screen.getByText('6.9 kg')).toBeInTheDocument();

    const healthRow = screen.getByText('Health').closest('div');
    expect(healthRow).toHaveTextContent('45');

    const powerRow = screen.getByText('Power').closest('div');
    expect(powerRow).toHaveTextContent('49');

    const damageRow = screen.getByText('Damage').closest('div');
    expect(damageRow).toHaveTextContent('49');

    const speedRow = screen.getByText('Speed').closest('div');
    expect(speedRow).toHaveTextContent('45');

    const baseExperienceRow = screen
      .getByText('Base Experience')
      .closest('div');
    expect(baseExperienceRow).toHaveTextContent('64');

    expect(screen.getByText('overgrow')).toBeInTheDocument();
    expect(screen.getByText('chlorophyll')).toBeInTheDocument();
  });
});
