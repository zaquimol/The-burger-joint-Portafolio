import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { X, ShoppingBag } from 'lucide-react';

const CartSidebar: React.FC = () => {
  const { cart, isSidebarOpen, toggleSidebar, updateQty, removeFromCart, total } = useCart();

  if (!isSidebarOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => toggleSidebar(false)}
      />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-surface-container h-full shadow-2xl flex flex-col border-l border-white/10 animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-surface-container-high">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-secondary-container" />
            <h2 className="font-display text-2xl uppercase tracking-tighter text-on-surface">Mi Pedido</h2>
          </div>
          <button 
            onClick={() => toggleSidebar(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center border border-white/5">
                <ShoppingBag size={40} className="text-neutral-600" />
              </div>
              <p className="text-on-surface-variant font-display uppercase text-sm tracking-widest">Tu pedido está vacío</p>
              <button 
                onClick={() => toggleSidebar(false)}
                className="text-secondary-container font-button uppercase text-xs border-b border-secondary-container"
              >
                Explorar Menú
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-4 bg-surface-container-low border border-white/5 rounded-sm">
                <img src={item.img} alt={item.title} className="w-20 h-20 object-cover" />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display text-lg uppercase text-on-surface">{item.title}</h3>
                    <span className="text-secondary-container font-display font-bold">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-3 bg-surface-container p-1 border border-white/5">
                      <button 
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-white/10"
                      >
                        -
                      </button>
                      <span className="w-4 text-center text-sm font-display">{item.qty}</span>
                      <button 
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-6 h-6 flex items-center justify-center hover:bg-white/10"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[10px] uppercase text-red-500 font-button hover:underline"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-white/5 bg-surface-container-high space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-display text-lg uppercase text-on-surface-variant">Total</span>
              <span className="font-display text-3xl text-secondary-container">${total.toFixed(2)}</span>
            </div>
            <Link 
              to="/pedido"
              onClick={() => toggleSidebar(false)}
              className="block w-full py-4 text-center bg-secondary-container text-on-secondary font-button uppercase tracking-widest hover:bg-amber-400 transition-all shadow-[0_4px_15px_rgba(250,189,0,0.3)]"
            >
              Confirmar Pedido
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
