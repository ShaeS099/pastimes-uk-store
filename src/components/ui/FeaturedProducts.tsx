'use client';

import { useState } from 'react';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/types';

// Dummy featured products data
const dummyFeaturedProducts: Product[] = [
  {
    _id: '1',
    name: 'LEGO Star Wars Millennium Falcon (2000)',
    description: 'Original LEGO Star Wars Millennium Falcon set from 2000. Complete with instructions and all pieces.',
    price: 299.99,
    originalPrice: 399.99,
    images: ['/images/products/lego-millennium-falcon.jpg'],
    category: 'toys',
    condition: 'like-new',
    brand: 'LEGO',
    stock: 2,
    featured: true,
    tags: ['LEGO', 'Star Wars', 'Millennium Falcon', 'Vintage'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    _id: '2',
    name: 'Y2K Butterfly Print Crop Top',
    description: 'Authentic early 2000s butterfly print crop top. Perfect for nostalgic fashion lovers.',
    price: 45.00,
    images: ['/images/products/y2k-crop-top.jpg'],
    category: 'clothing',
    condition: 'good',
    brand: 'Unknown',
    stock: 5,
    featured: true,
    tags: ['Y2K', 'Fashion', 'Butterfly', 'Crop Top'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    _id: '3',
    name: 'Funko Pop! Harry Potter - Harry Potter (Chase)',
    description: 'Rare chase variant of Harry Potter Funko Pop! figure. Limited edition collectible.',
    price: 89.99,
    images: ['/images/products/funko-harry-potter.jpg'],
    category: 'collectibles',
    condition: 'new',
    brand: 'Funko',
    stock: 1,
    featured: true,
    tags: ['Funko Pop', 'Harry Potter', 'Chase', 'Limited Edition'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    _id: '4',
    name: 'Hot Wheels Treasure Hunt - 1967 Camaro',
    description: 'Rare Hot Wheels Treasure Hunt series 1967 Camaro. Highly sought after by collectors.',
    price: 75.00,
    images: ['/images/products/hot-wheels-camaro.jpg'],
    category: 'collectibles',
    condition: 'new',
    brand: 'Hot Wheels',
    stock: 3,
    featured: true,
    tags: ['Hot Wheels', 'Treasure Hunt', 'Camaro', 'Rare'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    _id: '5',
    name: 'Pokemon Base Set Charizard Holo',
    description: 'Original Pokemon Base Set Charizard holographic card. Excellent condition.',
    price: 450.00,
    images: ['/images/products/pokemon-charizard.jpg'],
    category: 'collectibles',
    condition: 'like-new',
    brand: 'Pokemon',
    stock: 1,
    featured: true,
    tags: ['Pokemon', 'Charizard', 'Holo', 'Base Set'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    _id: '6',
    name: 'Tamagotchi Connection V4',
    description: 'Vintage Tamagotchi Connection V4 in working condition. Complete with original packaging.',
    price: 65.00,
    images: ['/images/products/tamagotchi-v4.jpg'],
    category: 'toys',
    condition: 'good',
    brand: 'Bandai',
    stock: 4,
    featured: true,
    tags: ['Tamagotchi', 'Virtual Pet', 'Vintage', 'Bandai'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

interface FeaturedProductsProps {
  products?: Product[];
}

export default function FeaturedProducts({ products = dummyFeaturedProducts }: FeaturedProductsProps) {
  const [cartItemCount, setCartItemCount] = useState(0);

  const handleAddToCart = (product: Product) => {
    // TODO: Implement actual cart functionality
    setCartItemCount(prev => prev + 1);
    console.log('Added to cart:', product.name);
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-picked nostalgic treasures that our customers love
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* View All Products Button */}
        <div className="text-center mt-12">
          <a
            href="/products"
            className="inline-flex items-center px-6 py-3 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-500 hover:text-white transition-colors font-semibold"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
} 