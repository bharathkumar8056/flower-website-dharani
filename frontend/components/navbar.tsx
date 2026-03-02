'use client';

import React from "react"

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Search, ChevronDown, User, LogOut } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';

interface NavDropdown {
  label: string;
  columns: {
    title: string;
    items: Array<{ label: string; href: string }>;
  }[];
}

const productDropdowns: Record<string, NavDropdown> = {
  Flowers: {
    label: 'Shop By Flowers',
    columns: [
      {
        title: 'Flower Types',
        items: [
          { label: 'Premium Roses', href: '/products?category=Premium%20Roses' },
          { label: 'Tulips & Spring', href: '/products?category=Tulips%20%26%20Spring%20Flowers' },
          { label: 'Sunflowers', href: '/products?category=Sunflowers%20%26%20Bright%20Flowers' },
          { label: 'White & Luxury', href: '/products?category=White%20%26%20Luxury%20Flowers' },
          { label: 'Purple & Exotic', href: '/products?category=Purple%20%26%20Exotic%20Flowers' },
          { label: 'Mixed Bouquets', href: '/products?category=Mixed%20Bouquets' },
        ],
      },
      {
        title: 'Special Arrangements',
        items: [
          { label: 'Premium Luxury', href: '/products?category=Premium%20Luxury' },
          { label: 'Exotic & Tropical', href: '/products?category=Exotic%20%26%20Tropical' },
          { label: 'Anniversary', href: '/products?category=Anniversary%20Collection' },
          { label: 'Birthday', href: '/products?category=Birthday%20Collection' },
        ],
      },
      {
        title: 'By Price',
        items: [
          { label: 'Below ₹1000', href: '/products?price=0-1000' },
          { label: '₹1000 - ₹1500', href: '/products?price=1000-1500' },
          { label: '₹1500 - ₹2000', href: '/products?price=1500-2000' },
          { label: 'Above ₹2000', href: '/products?price=2000+' },
        ],
      },
      {
        title: 'By Occasions',
        items: [
          { label: 'Congratulations', href: '/products?occasion=congratulations' },
          { label: 'Get Well Soon', href: '/products?occasion=get-well' },
          { label: 'Thank You', href: '/products?occasion=thank-you' },
          { label: 'Sympathy', href: '/products?occasion=sympathy' },
          { label: 'New Baby', href: '/products?occasion=new-baby' },
        ],
      },
    ],
  },
};

export function Navbar() {
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { items } = useCart();
  const cartCount = items.length;

  // Check authentication status
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    setShowUserMenu(false);
    router.push('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-display text-lg font-bold">B</span>
            </div>
            <span className="text-xl font-display font-semibold text-primary hidden sm:inline">
              Blossom
            </span>
          </Link>

          {/* Desktop Navigation Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              href="/"
              className="px-4 py-2 text-foreground font-display font-semibold hover:text-primary transition-colors rounded-lg hover:bg-muted"
            >
              Home
            </Link>

            {/* Products with Mega Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('Products')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center space-x-1 px-4 py-2 text-foreground font-display font-semibold hover:text-primary transition-colors rounded-lg hover:bg-muted">
                <span>Products</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Mega Dropdown Menu */}
              {openDropdown === 'Products' && (
                <div className="absolute left-0 mt-0 w-max bg-card border border-border shadow-xl rounded-lg py-6 px-8 z-50">
                  <div className="grid grid-cols-4 gap-8">
                    {productDropdowns.Flowers.columns.map((column, idx) => (
                      <div key={idx}>
                        <h3 className="font-display font-bold text-foreground mb-4 text-sm uppercase tracking-wide">
                          {column.title}
                        </h3>
                        <ul className="space-y-3">
                          {column.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link
                                href={item.href}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="px-4 py-2 text-foreground font-display font-semibold hover:text-primary transition-colors rounded-lg hover:bg-muted"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="px-4 py-2 text-foreground font-display font-semibold hover:text-primary transition-colors rounded-lg hover:bg-muted"
            >
              Contact
            </Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search flowers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-border bg-muted focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                type="submit"
                className="absolute right-3 top-2.5 p-0 text-muted-foreground hover:text-primary transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Cart, Auth, and Mobile Menu */}
          <div className="flex items-center space-x-2">
            {/* Desktop Auth Buttons */}
            {!isLoggedIn ? (
              <div className="hidden md:flex items-center space-x-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-foreground font-semibold hover:text-primary transition-colors rounded-lg hover:bg-muted"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <div className="hidden md:block relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 px-3 py-2 text-foreground hover:text-primary transition-colors rounded-lg hover:bg-muted"
                >
                  <User size={20} />
                  <span className="font-semibold">{user?.username || 'User'}</span>
                  <ChevronDown size={16} />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2 z-50">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-semibold text-foreground">{user?.fullName}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-foreground hover:bg-muted flex items-center space-x-2"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            <Link
              href="/cart"
              className="relative p-2 text-foreground hover:text-primary transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              Contact
            </Link>

            {/* Mobile Auth Section */}
            <div className="border-t border-border pt-2 mt-2">
              {!isLoggedIn ? (
                <>
                  <Link
                    href="/login"
                    className="block px-4 py-2 text-foreground hover:bg-muted hover:text-primary rounded-lg transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="block px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors mx-4 mt-2 text-center"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <div className="px-4 py-2 border-b border-border mb-2">
                    <p className="text-sm font-semibold text-foreground">{user?.fullName}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-foreground hover:bg-muted rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
