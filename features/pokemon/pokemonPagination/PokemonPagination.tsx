import { PaginationControls, PageButton } from './pokemonPagination.styles';
/*Defines the props for the PokemonPagination component.*/
type PokemonPaginationProps = {
    currentPage: number;
    totalPages: number;
    onNext: () => void;
    onPrevious: () => void;
};

/*Can also do props.PokemonPaginationProps, but destructuring is cleaner. This way i dont have to use props.something*/
export default function PokemonPagination({ currentPage, totalPages, onNext, onPrevious }: PokemonPaginationProps) {
    return (
        <PaginationControls>
            <PageButton onClick={onPrevious} disabled={currentPage === 1}>
                Previous
            </PageButton>
            <span>
                Page {currentPage} of {totalPages}
            </span>
            <PageButton onClick={onNext} disabled={currentPage === totalPages}>
                Next
            </PageButton>
        </PaginationControls>
    );
}