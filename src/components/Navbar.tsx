import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logoMinimalista from '../assets/Logo minimalista.png';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { toggleSidebar, cart } = useCart();
  const isMenuPage = location.pathname === '/menu';
  const isOrderPage = location.pathname === '/pedido';

  const cartItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="fixed top-0 w-full z-50 bg-neutral-950/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] h-20 flex items-center">
      <nav className="flex justify-between items-center px-8 w-full max-w-7xl mx-auto">
        <Link to="/" className="flex items-center">
          <img src={logoMinimalista} alt="THE BURGER JOINT" className="h-12 w-auto" />
        </Link>
        
        {!isOrderPage && (
          <>
            <div className="hidden md:flex items-center gap-8 font-display uppercase tracking-widest font-bold">
              <Link 
                to="/#history-section" 
                className="text-neutral-400 hover:text-amber-400 transition-colors duration-300"
                onClick={() => {
                  if (location.pathname === '/') {
                    document.getElementById('history-section')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Historia
              </Link>
              <Link 
                to="/menu" 
                className={`${isMenuPage ? 'text-amber-500 border-b-2 border-amber-500 pb-1' : 'text-neutral-400 hover:text-amber-400'} transition-colors duration-300`}
              >
                Menú
              </Link>
              <Link 
                to="/#contact-section" 
                className="text-neutral-400 hover:text-amber-400 transition-colors duration-300"
                onClick={() => {
                  if (location.pathname === '/') {
                    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Contacto
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {isMenuPage ? (
                <button 
                  onClick={() => toggleSidebar(true)}
                  className="relative bg-secondary-container text-on-secondary px-6 py-3 font-button rounded-sm uppercase transition-all active:scale-95 hover:bg-amber-400 shadow-[0_0_15px_rgba(250,189,0,0.3)] flex items-center gap-2"
                >
                  MI PEDIDO
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-neutral-950 font-bold">
                      {cartItemsCount}
                    </span>
                  )}
                </button>
              ) : (
                <Link 
                  to="/menu"
                  className="bg-secondary-container text-on-secondary px-6 py-3 font-button rounded-sm uppercase transition-all active:scale-95 hover:bg-amber-400 shadow-[0_0_15px_rgba(250,189,0,0.3)]"
                >
                  ORDENAR AHORA
                </Link>
              )}
            </div>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
