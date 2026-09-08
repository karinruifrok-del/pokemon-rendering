'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
  /* Using the lazy vorm of useState, so the cache isn't build again on renders. */
  const [queryClient] = useState(() => new QueryClient());
  return (
    /* Wrapper component that wraps every descendant component */
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
