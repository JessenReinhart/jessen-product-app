import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '@/lib/api';
import { queryKeys } from '@/lib/query-keys';

export function useProductQuery(id: string) {
  return useQuery({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => fetchProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}
