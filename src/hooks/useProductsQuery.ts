import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '@/lib/api';
import { queryKeys, ProductQueryParams } from '@/lib/query-keys';

export function useProductsQuery(params: ProductQueryParams) {
  return useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: () => fetchProducts(
      params.limit,
      params.skip,
      params.search,
      params.category
    ),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}