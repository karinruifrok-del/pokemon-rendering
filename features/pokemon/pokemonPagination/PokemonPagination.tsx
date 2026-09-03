import { PaginationControls, PageButton } from './pokemonPagination.styles';
/*Defines the props for the PokemonPagination component.*/
type PokemonPaginationProps = {
    currentPage: number;
    totalPages: number;
    handleNext: () => void;
    handlePrevious: () => void;
};

/*Can also do props.PokemonPaginationProps, but destructuring is cleaner. This way i dont have to use props.something*/
export default function PokemonPagination({ currentPage, totalPages, handleNext, handlePrevious }: PokemonPaginationProps) {
    const onNext = () => {
        handleNext();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onPrevious = () => {
        handlePrevious();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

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