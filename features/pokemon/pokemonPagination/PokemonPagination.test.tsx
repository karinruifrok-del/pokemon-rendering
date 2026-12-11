import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import PokemonPagination from './PokemonPagination';

describe('PokemonPagination', () => {
  test('call onPrevious when the button is clicked', () => {
    const mockOnPrevious = vi.fn();

    render(
      <PokemonPagination
        currentPage={2}
        totalPages={68}
        handleNext={vi.fn()}
        handlePrevious={mockOnPrevious}
      />,
    );

    fireEvent.click(screen.getByText('Previous'));

    expect(mockOnPrevious).toHaveBeenCalled();
  });

  test('call onNext when the button is clicked', () => {
    const mockOnNext = vi.fn();

    render(
      <PokemonPagination
        currentPage={2}
        totalPages={68}
        handleNext={mockOnNext}
        handlePrevious={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByText('Next'));

    expect(mockOnNext).toHaveBeenCalled();
  });
});
