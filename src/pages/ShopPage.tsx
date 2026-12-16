import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Package,
  ShoppingCart,
  Trash2,
  ArrowRight,
  Truck,
  Zap,
  Clock,
} from 'lucide-react';
import { IMAGES, PageRoute } from '../data/quickshipData';
import { SmartImage } from '../components/BrandMark';

interface ShopProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  deliveryEta: string;
  weightLimit: string;
  description: string;
  popularity: number;
  rating: number;
  image: string;
}

const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'shipping-pack-499',
    name: 'Shipping',
    category: 'Uncategorized',
    price: 499,
    deliveryEta: '3–5 business days',
    weightLimit: 'Up to 5 kg',
    description:
      'Quick Ship Enterprises standard e-commerce parcel shipping package with pan-India carrier coverage.',
    popularity: 98,
    rating: 4.9,
    image: IMAGES.expressTruck,
  },
  {
    id: 'standard-within-city-180',
    name: 'Standard Delivery Service (Within City)',
    category: 'Domestic Courier Services',
    price: 180,
    deliveryEta: '3–5 business days',
    weightLimit: 'Up to 5 kg (Within city)',
    description:
      'Delivered within 3-5 business days using our network of reliable local carriers for prompt, secure delivery.',
    popularity: 92,
    rating: 4.8,
    image: IMAGES.reverseLogistics,
  },
  {
    id: 'standard-delivery-500',
    name: 'Standard Delivery Service',
    category: 'Domestic Courier Services',
    price: 500,
    deliveryEta: '3–5 business days',
    weightLimit: 'Up to 5 kg',
    description:
      'Cost-effective pan-India standard shipping across 29,000+ pin codes with automated pickup.',
    popularity: 95,
    rating: 4.8,
    image: IMAGES.heroFleet,
  },
  {
    id: 'express-delivery-800',
    name: 'Express Delivery Service',
    category: 'Air Freight',
    price: 800,
    deliveryEta: '1–2 business days',
    weightLimit: 'Up to 5 kg',
    description:
      'Priority air cargo transit for urgent e-commerce dispatches needing 1–2 business day delivery.',
    popularity: 90,
    rating: 4.9,
    image: IMAGES.airFreight,
  },
  {
    id: 'same-day-delivery-1200',
    name: 'Same Day Delivery Service',
    category: 'Express Courier',
    price: 1200,
    deliveryEta: 'Same day (orders before 12 PM)',
    weightLimit: 'Up to 5 kg',
    description:
      'Rapid same-day fulfillment for metro and local orders placed before 12 PM.',
    popularity: 85,
    rating: 5.0,
    image: IMAGES.warehouseTeam,
  },
];

type SortKey = 'default' | 'popularity' | 'rating' | 'latest' | 'price-asc' | 'price-desc';

interface ShopPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ShopPage({ onNavigate }: ShopPageProps) {
  const [sortBy, setSortBy] = useState<SortKey>('default');
  const [cart, setCart] = useState<{ product: ShopProduct; qty: number }[]>([]);
  const [checkedOut, setCheckedOut] = useState(false);

  const sortedProducts = useMemo(() => {
    const list = [...SHOP_PRODUCTS];
    switch (sortBy) {
      case 'popularity':
        return list.sort((a, b) => b.popularity - a.popularity);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'latest':
        return list.reverse();
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      default:
        return list;
    }
  }, [sortBy]);

  const addToCart = (product: ShopProduct) => {
    setCheckedOut(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  return (
    <div>
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F7F4FF] to-[#EDE9FE] border-b border-violet-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="hover:underline cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <span>Shop</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1E0B3B]">
                Shop
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl">
                Prepaid shipping plans and courier service packages from Quick Ship Enterprises.
              </p>

              <div className="pt-1">
                <label htmlFor="shop-sort" className="sr-only">
                  Sort shipping packages
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-sm font-medium text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
                >
                  <option value="default">Default sorting</option>
                  <option value="popularity">Sort by popularity</option>
                  <option value="rating">Sort by average rating</option>
                  <option value="latest">Sort by latest</option>
                  <option value="price-asc">Sort by price: low to high</option>
                  <option value="price-desc">Sort by price: high to low</option>
                </select>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-violet-200 shadow-lg shadow-violet-950/10 aspect-[16/9] bg-white">
                <SmartImage
                  src={IMAGES.heroShop}
                  alt="Prepared shipping boxes and courier parcels on dispatch counter"
                  fallbackLabel="Shipping Packages &amp; Plans"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog + Cart */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF]/50">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Product Grid */}
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-semibold text-slate-500">
              Showing all {sortedProducts.length} results
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-violet-100 bg-white overflow-hidden flex flex-col justify-between hover:border-violet-300 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#F7F4FF] overflow-hidden">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-violet-700">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.weightLimit}</span>
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#1E0B3B]">
                        {product.name}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                        <Clock className="h-3.5 w-3.5 text-violet-600" />
                        <span>{product.deliveryEta}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-violet-100 flex items-center justify-between gap-4">
                    <span className="font-display text-xl font-extrabold text-[#1E0B3B] tabular-nums">
                      ₹{product.price.toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add to cart</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart & Checkout Summary */}
          <aside className="lg:col-span-4 rounded-2xl border border-violet-200 bg-white p-6 space-y-5 lg:sticky lg:top-28 shadow-sm">
            <div className="flex items-center justify-between border-b border-violet-100 pb-4">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-violet-700" />
                <h2 className="font-display text-lg font-bold text-[#1E0B3B]">
                  Order Cart
                </h2>
              </div>
              <span className="text-xs font-mono font-bold text-violet-700 tabular-nums">
                {cart.reduce((s, i) => s + i.qty, 0)} items
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-sm text-slate-500">
                  Your shipping cart is currently empty.
                </p>
                <p className="text-xs text-slate-400">
                  Select any shipping service package to calculate and book.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-violet-100">
                {cart.map((item) => (
                  <li key={item.product.id} className="py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#1E0B3B]">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-slate-500 font-mono tabular-nums">
                        {item.qty} × ₹{item.product.price.toFixed(2)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label={`Remove ${item.product.name}`}
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="border-t border-violet-100 pt-4 space-y-3">
              <div className="flex items-center justify-between text-base font-bold text-[#1E0B3B]">
                <span>Total</span>
                <span className="font-mono tabular-nums">₹{cartTotal.toFixed(2)}</span>
              </div>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => {
                  setCheckedOut(true);
                  setCart([]);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>Proceed to Order</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {checkedOut && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800 flex items-start gap-2"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    Order confirmed! Check your email or open the Merchant Dashboard to manage your shipment.
                  </span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5 text-violet-600" />
                  <span>Pan-India Delivery</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/shipping-policy')}
                  className="inline-flex items-center gap-1 text-violet-700 hover:underline cursor-pointer"
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Shipping Policy</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
