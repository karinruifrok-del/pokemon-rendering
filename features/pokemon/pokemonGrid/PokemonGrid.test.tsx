import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import PokemonGrid from './PokemonGrid';

describe('PokemonGrid', () => {
  test('renders one card per pokemon', () => {
    const pokemons = [
      {
        id: 1,
        name: 'bulbasaur',
        image: 'https://example.com/bulbasaur.png',
      },
      {
        id: 2,
        name: 'ivysaur',
        image: 'https://example.com/ivysaur.png',
      },
    ];

    render(<PokemonGrid pokemonList={pokemons} />);

    // controls if element is in DOM
    expect(screen.getByText('bulbasaur')).toBeInTheDocument();
    expect(screen.getByText('ivysaur')).toBeInTheDocument();
  });

  test('links each card to each own detail page', () => {
    const pokemons = [
      {
        id: 1,
        name: 'bulbasaur',
        image: 'https://example.com/bulbasaur.png',
      },
    ];

    render(<PokemonGrid pokemonList={pokemons} />);

    expect(screen.getByRole('link', { name: /bulbasaur/i })).toHaveAttribute(
      'href',
      '/pokemon/1',
    );
  });
});
