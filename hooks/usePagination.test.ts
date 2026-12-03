import { describe, expect, test, vi } from 'vitest';
import { usePagination } from './usePagination';

describe('usePagination', () => {
  test('calculates currentPage and totalPages correct', () => {
    const mockSetOffset = vi.fn();
    const result = usePagination(40, mockSetOffset, 68);

    expect(result.currentPage).toBe(3);
    expect(result.totalPages).toBe(4);
  });

  test('calls handleNext with new value when maximum is not reached', () => {
    const mockSetOffset = vi.fn();
    const { handleNext } = usePagination(10, mockSetOffset, 50);

    handleNext();

    expect(mockSetOffset).toHaveBeenCalledWith(30);
  });

  test('does not call handleNext if maximum is reached', () => {
    const mockSetOffset = vi.fn();
    const { handleNext } = usePagination(10, mockSetOffset, 30);

    handleNext();

    expect(mockSetOffset).not.toHaveBeenCalled();
  });

  test('call handlePrevious with new value when maximum is not reached', () => {
    const mockSetOffset = vi.fn();
    const { handlePrevious } = usePagination(30, mockSetOffset, 60);

    handlePrevious();

    expect(mockSetOffset).toHaveBeenCalledWith(10);
  });

  test('does not call handlePrevious if maximum is reached', () => {
    const mockSetOffset = vi.fn();
    const { handlePrevious } = usePagination(0, mockSetOffset, 60);

    handlePrevious();

    expect(mockSetOffset).not.toHaveBeenCalled();
  });
});
