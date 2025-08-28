'use client';

import { useState, useMemo } from 'react';
import { products, categories } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/lib/cart-context';
import { FilterOptions, SortOptions, Product } from '@/lib/types';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
  const { addItem } = useCart();
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    category: '',
    priceRange: [0, 1000],
    bestSellersOnly: false,
    searchQuery: ''
  });
  const [sortOptions, setSortOptions] = useState<SortOptions>({
    field: 'name',
    direction: 'asc'
  });

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (filterOptions.category && product.category !== filterOptions.category) {
        return false;
      }
      
      // Price range filter
      if (product.price < filterOptions.priceRange[0] || product.price > filterOptions.priceRange[1]) {
        return false;
      }
      
      // Best sellers filter
      if (filterOptions.bestSellersOnly && !product.isBestSeller) {
        return false;
      }
      
      // Search filter
      if (filterOptions.searchQuery) {
        const query = filterOptions.searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDescription = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesDescription) {
          return false;
        }
      }
      
      return true;
    });

    // Sorting
    filtered.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortOptions.field) {
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'bestSeller':
          aValue = a.isBestSeller ? 1 : 0;
          bValue = b.isBestSeller ? 1 : 0;
          break;
        default:
          return 0;
      }
      
      if (sortOptions.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [filterOptions, sortOptions]);

  const handleAddToCart = (product: Product) => {
    addItem(product);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-lg text-gray-600">Discover our complete range of premium supplements</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={filterOptions.searchQuery}
                onChange={(e) => setFilterOptions(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select
              value={filterOptions.category || "all"}
              onValueChange={(value) => setFilterOptions(prev => ({ ...prev, category: value === "all" ? "" : value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Price Range */}
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Min Price"
                value={filterOptions.priceRange[0]}
                onChange={(e) => setFilterOptions(prev => ({ 
                  ...prev, 
                  priceRange: [parseFloat(e.target.value) || 0, prev.priceRange[1]] 
                }))}
              />
              <Input
                type="number"
                placeholder="Max Price"
                value={filterOptions.priceRange[1]}
                onChange={(e) => setFilterOptions(prev => ({ 
                  ...prev, 
                  priceRange: [prev.priceRange[0], parseFloat(e.target.value) || 1000] 
                }))}
              />
            </div>

            {/* Best Sellers Only */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="bestSellersOnly"
                checked={filterOptions.bestSellersOnly}
                onChange={(e) => setFilterOptions(prev => ({ ...prev, bestSellersOnly: e.target.checked }))}
                className="rounded"
              />
              <Label htmlFor="bestSellersOnly">Best Sellers Only</Label>
            </div>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <Select
              value={`${sortOptions.field}-${sortOptions.direction}`}
              onValueChange={(value) => {
                const [field, direction] = value.split('-') as [SortOptions['field'], SortOptions['direction']];
                setSortOptions({ field, direction });
              }}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name A-Z</SelectItem>
                <SelectItem value="name-desc">Name Z-A</SelectItem>
                <SelectItem value="price-asc">Price Low to High</SelectItem>
                <SelectItem value="price-desc">Price High to Low</SelectItem>
                <SelectItem value="bestSeller-desc">Best Sellers First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredAndSortedProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <Card key={product.id} className="h-full flex flex-col">
              <CardHeader className="pb-3">
                <div className="aspect-square bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  {product.image ? <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" /> : <p>{product.name}</p>}
                </div>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {product.category}
                  </Badge>
                  {product.isBestSeller && (
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-xs ml-1">Best Seller</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0 flex-1 flex flex-col">
                <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                <CardDescription className="mb-4 flex-1 line-clamp-3">
                  {product.description}
                </CardDescription>
                <div className="mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                    <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/products/${product.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        View Details
                      </Button>
                    </Link>
                    <Button 
                      size="sm" 
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className="flex-1"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <Button 
              variant="outline" 
              onClick={() => setFilterOptions({
                category: '',
                priceRange: [0, 1000],
                bestSellersOnly: false,
                searchQuery: ''
              })}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
