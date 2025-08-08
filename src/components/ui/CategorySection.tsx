import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'toys',
    name: 'Toys & Games',
    description: 'LEGO sets, action figures, board games, and classic toys from the 2000s',
    image: '/images/categories/toys.jpg',
    productCount: 150,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'clothing',
    name: 'Y2K Fashion',
    description: 'Vintage clothing, accessories, and fashion items from the early 2000s',
    image: '/images/categories/clothing.jpg',
    productCount: 200,
    color: 'from-pink-500 to-purple-500',
  },
  {
    id: 'collectibles',
    name: 'Collectibles',
    description: 'Funko Pops, trading cards, limited editions, and rare collectible items',
    image: '/images/categories/collectibles.jpg',
    productCount: 100,
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'rare-finds',
    name: 'Rare Finds',
    description: 'Hard-to-find items, discontinued products, and exclusive releases',
    image: '/images/categories/rare-finds.jpg',
    productCount: 50,
    color: 'from-orange-500 to-red-500',
  },
];

export default function CategorySection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Our Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From classic toys to vintage fashion, discover nostalgic treasures organized just for you
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group block"
            >
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
                {/* Category Image */}
                <div className="aspect-square relative overflow-hidden bg-gray-200">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-2xl font-bold mb-2">{category.name}</div>
                      <div className="text-sm opacity-90">{category.productCount} items</div>
                    </div>
                  </div>
                  
                  {/* Placeholder for actual images */}
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    <span className="text-gray-500 text-sm">Image Placeholder</span>
                  </div>
                </div>

                {/* Category Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {category.productCount} items
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
} 