import { Link } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Flower2 } from 'lucide-react';
import { Header } from '../components/Header';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

export function Cart() {
  const { items, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) {
      toast.error('Seu carrinho está vazio');
      return;
    }

    // Criar mensagem para WhatsApp
    let message = '🛍️ *Olá! Gostaria de finalizar meu pedido:*\n\n';
    
    items.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Tamanho: ${item.size}\n`;
      message += `   Quantidade: ${item.quantity}\n`;
      message += `   Preço: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    message += `💰 *Total: R$ ${getTotal().toFixed(2)}*\n\n`;
    message += 'Aguardo confirmação! 😊';

    // Encode mensagem para URL
    const encodedMessage = encodeURIComponent(message);
    
    // Número do WhatsApp (substitua pelo número da loja)
    const phoneNumber = '5581999194982'; // Formato: código do país + DDD + número
    
    // Abrir WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    
    // Opcional: Limpar carrinho após enviar
    // clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="bg-white rounded-3xl shadow-lg p-12 border border-pink-100">
              <div className="mb-6 flex justify-center">
                <div className="bg-pink-100 p-6 rounded-full">
                  <ShoppingBag className="w-16 h-16 text-pink-400" />
                </div>
              </div>
              <h2 className="text-2xl font-serif text-gray-800 mb-3">
                Seu carrinho está vazio
              </h2>
              <p className="text-gray-600 mb-8">
                Que tal adicionar algumas peças lindas da nossa coleção?
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-xl"
              >
                <ArrowLeft className="w-5 h-5" />
                Ver Produtos
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Continuar Comprando
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-pink-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif text-gray-800 flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6 text-pink-500" />
                  Meu Carrinho
                </h2>
                <button
                  onClick={() => {
                    clearCart();
                    toast.success('Carrinho limpo');
                  }}
                  className="text-sm text-gray-500 hover:text-rose-600 transition-colors"
                >
                  Limpar tudo
                </button>
              </div>

              <div className="space-y-4">
                {items.map(item => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">Tamanho: {item.size}</p>
                      <p className="text-lg font-bold text-pink-600">
                        R$ {item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="text-rose-500 hover:text-rose-700 transition-colors p-1"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                      <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="p-2 hover:bg-pink-50 rounded-l-lg transition-colors"
                        >
                          <Minus className="w-4 h-4 text-pink-600" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="p-2 hover:bg-pink-50 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-4 h-4 text-pink-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-pink-100 sticky top-24">
              <h3 className="text-xl font-serif text-gray-800 mb-6 flex items-center gap-2">
                <Flower2 className="w-5 h-5 text-pink-500" />
                Resumo do Pedido
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>R$ {getTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  <span className="text-green-600">A calcular</span>
                </div>
                <div className="border-t border-pink-100 pt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total</span>
                    <span className="text-pink-600">R$ {getTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mb-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Finalizar no WhatsApp
              </button>

              <p className="text-xs text-center text-gray-500">
                Você será direcionado para o WhatsApp para confirmar seu pedido
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
