import { useState } from 'react';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { Flower2, Sparkles } from 'lucide-react';

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-pink-400 via-rose-300 to-pink-300 py-16">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 animate-pulse">
            <Flower2 className="w-32 h-32 text-white" />
          </div>
          <div className="absolute bottom-10 right-20 animate-pulse" style={{ animationDelay: '1s' }}>
            <Flower2 className="w-24 h-24 text-white" />
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '0.5s' }}>
            <Flower2 className="w-40 h-40 text-white" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-serif text-white">Coleção Primavera</h2>
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
          <p className="text-xl text-white/90 max-w-2xl mx-auto font-light">
            Descubra peças únicas e delicadas para realçar sua beleza
          </p>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg scale-105'
                  : 'bg-white text-pink-600 hover:bg-pink-50 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Flower2 className="w-6 h-6" />
            <p className="text-lg font-serif">Boutique Rosa</p>
          </div>
          <p className="text-white/80 text-sm">
            Moda feminina com delicadeza e estilo ✨
          </p>
        </div>
      </footer>
    </div>
  );
}
