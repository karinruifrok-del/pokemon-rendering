import { useRef, useState } from 'react';

export const LIMIT = 20; // Number of Pokémon to fetch for each page

export function usePagination() {
    /*Tracks which page you are on*/
    const [offset, setOffset] = useState(0);
    /*Will be value with total pokemons in API*/
    const totalCount = useRef(0);

    /*Calculates the current page based on the offset*/
    const currentPage = offset / LIMIT + 1;
    /*Calculates the total number of pages based on the total count of Pokémon and the limit per page. rounds up, so we don't miss any Pokémon on for example the last page*/
    const totalPages = Math.ceil(totalCount.current / LIMIT);

    const handleNext = () => {
        if (offset + LIMIT < totalCount.current) setOffset(offset + LIMIT);
    };

    const handlePrevious = () => {
        if (offset - LIMIT >= 0) setOffset(offset - LIMIT);
    };

    return { offset, totalCount, currentPage, totalPages, handleNext, handlePrevious };
}
