'use client';

import ErrorMessage from '@/components/ErrorMessage';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <ErrorMessage 
      message={error.message || 'Something went wrong'} 
      onRetry={reset} 
    />
  );
}