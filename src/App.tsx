import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';

import { CartProvider } from './context/CartContext';
import CartSidebar from './components/CartSidebar';

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <CartSidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/pedido" element={<Order />} />
        </Routes>
      </Router>
    </CartProvider>
  );
};

export default App;
