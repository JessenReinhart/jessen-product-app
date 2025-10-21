"use client";

import CategoryFilter from "@/components/CategoryFilter";
import Pagination from "@/components/Pagination";
import ProductCard from "@/components/ProductCard";
import SearchFilter from "@/components/SearchFilter";
import { useCategoriesQuery } from "@/hooks/useCategoriesQuery";
import { useProductsQuery } from "@/hooks/useProductsQuery";
import { useUpdateUrl } from "@/hooks/useUpdateURL";
import { Product } from "@/lib/types";
import { useSearchParams } from "next/navigation";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const updateUrl = useUpdateUrl();

  const itemsPerPage = 12;

  const currentPage = Number(searchParams.get("page")) || 1;
  const searchTerm = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "all";

  const {
    data: productsData,
    isLoading,
    error,
  } = useProductsQuery({
    limit: itemsPerPage,
    skip: (currentPage - 1) * itemsPerPage,
    search: searchTerm || undefined,
    category: selectedCategory !== "all" ? selectedCategory : undefined,
  });

  const { data: categories = [] } = useCategoriesQuery();

  const products = productsData?.products || [];
  const totalProducts = productsData?.total || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <SearchFilter
          value={searchTerm}
          onSearchChange={(term) => updateUrl({ search: term, page: "1" })}
        />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={(category) => updateUrl({ category, page: "1" })}
        />
      </div>

      <ProductList
        products={products}
        isLoading={isLoading}
        error={error}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        currentPage={currentPage}
        totalProducts={totalProducts}
        itemsPerPage={itemsPerPage}
        updateUrl={updateUrl}
      />
    </div>
  );
}

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
  searchTerm: string;
  selectedCategory: string;
  currentPage: number;
  totalProducts: number;
  itemsPerPage: number;
  updateUrl: (updates: Record<string, string | null>) => void;
}

function ProductList({
  products,
  isLoading,
  error,
  searchTerm,
  selectedCategory,
  currentPage,
  totalProducts,
  itemsPerPage,
  updateUrl,
}: ProductListProps) {
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error loading products: {error.message}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          No products found
          {(searchTerm || selectedCategory !== "all") &&
            " matching your criteria"}
        </p>
        {(searchTerm || selectedCategory !== "all") && (
          <button
            onClick={() => updateUrl({ search: null, category: null })}
            className="mt-4 text-blue-600 hover:text-blue-800 underline"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={totalProducts}
        itemsPerPage={itemsPerPage}
        onPageChange={(page) => updateUrl({ page: page.toString() })}
      />
    </>
  );
}
