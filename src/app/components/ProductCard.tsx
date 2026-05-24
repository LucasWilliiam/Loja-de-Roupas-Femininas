import { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

const sizes = ['PP', 'P', 'M', 'G', 'GG'];

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Por favor, selecione um tamanho');
      return;
    }

    addToCart(product, selectedSize);
    toast.success(`${product.name} (${selectedSize}) adicionado ao carrinho!`);
    setSelectedSize('');
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-pink-100">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full hover:bg-white transition-colors shadow-lg"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              liked ? 'fill-rose-500 text-rose-500' : 'text-gray-600'
            }`}
          />
        </button>
        <div className="absolute bottom-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
          {product.category}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mb-4">
          <label className="text-sm text-gray-700 font-medium mb-2 block">
            Tamanho:
          </label>
          <div className="flex gap-2">
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                  selectedSize === size
                    ? 'bg-pink-500 text-white shadow-md scale-105'
                    : 'bg-pink-50 text-pink-700 hover:bg-pink-100'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-pink-600">
            R$ {product.price.toFixed(2)}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <ShoppingCart className="w-5 h-5" />
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
}
