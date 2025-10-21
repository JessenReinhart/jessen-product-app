import { useQuery } from '@tanstack/react-query';
import { fetchCategoryList } from '@/lib/api';
import { queryKeys } from '@/lib/query-keys';

export function useCategoriesQuery() {
  return useQuery({
    queryKey: queryKeys.categories.list(),
    queryFn: fetchCategoryList,
    staleTime: 30 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });
}