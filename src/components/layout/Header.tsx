'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { formatPrice } from '@/utils/format';

interface HeaderProps {
  cartItemCount?: number;
}

export default function Header({ cartItemCount = 0 }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Pastimes UK</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-orange-600 transition-colors">
              All Products
            </Link>
            <Link href="/products?category=toys" className="text-gray-700 hover:text-orange-600 transition-colors">
              Toys
            </Link>
            <Link href="/products?category=clothing" className="text-gray-700 hover:text-orange-600 transition-colors">
              Clothing
            </Link>
            <Link href="/products?category=collectibles" className="text-gray-700 hover:text-orange-600 transition-colors">
              Collectibles
            </Link>
            <Link href="/products?category=rare-finds" className="text-gray-700 hover:text-orange-600 transition-colors">
              Rare Finds
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for nostalgic treasures..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <Link href="/account" className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-orange-600 transition-colors">
              <User className="h-5 w-5" />
              <span>Account</span>
            </Link>
            
            <Link href="/cart" className="relative flex items-center space-x-1 text-gray-700 hover:text-orange-600 transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden md:inline">Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-orange-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden py-4">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search for nostalgic treasures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </form>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/products" className="text-gray-700 hover:text-orange-600 transition-colors">
                All Products
              </Link>
              <Link href="/products?category=toys" className="text-gray-700 hover:text-orange-600 transition-colors">
                Toys
              </Link>
              <Link href="/products?category=clothing" className="text-gray-700 hover:text-orange-600 transition-colors">
                Clothing
              </Link>
              <Link href="/products?category=collectibles" className="text-gray-700 hover:text-orange-600 transition-colors">
                Collectibles
              </Link>
              <Link href="/products?category=rare-finds" className="text-gray-700 hover:text-orange-600 transition-colors">
                Rare Finds
              </Link>
              <Link href="/account" className="text-gray-700 hover:text-orange-600 transition-colors">
                Account
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
} 