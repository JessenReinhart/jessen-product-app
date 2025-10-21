import { Product, ProductsResponse, Category } from './types';

const API_BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(limit: number = 10, skip: number = 0, searchQuery?: string, category?: string): Promise<ProductsResponse> {
  let url = `${API_BASE_URL}/products`;
  
  if (searchQuery && searchQuery.trim()) {
    url = `${API_BASE_URL}/products/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`;
  } else if (category && category !== 'all') {
    url = `${API_BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`;
  } else {
    url = `${API_BASE_URL}/products?limit=${limit}&skip=${skip}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchProductById(id: string): Promise<Product> {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${API_BASE_URL}/products/categories`);

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchCategoryList(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error(`Failed to fetch category list: ${response.statusText}`);
  }

  return response.json();
}