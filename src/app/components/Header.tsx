import { Link } from 'react-router';
import { ShoppingBag, Flower2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export function Header() {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-pink-400 via-pink-300 to-rose-300 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Flower2 className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-serif text-white tracking-wide">Boutique Rosa</h1>
          </Link>
          
          <Link
            to="/cart"
            className="relative bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-2.5 rounded-full transition-all flex items-center gap-2 border border-white/30"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Carrinho</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
