"use client";

import ErrorState from '@/components/ErrorState';

type Props = {
    error: Error & { digest?: string };
    reset: () => void;
};

export default function Error({ error }: Props) {
    return (
        <ErrorState error={error.message} />
    );
}
