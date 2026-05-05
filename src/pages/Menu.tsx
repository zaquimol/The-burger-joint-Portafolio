import React, { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';

// Import images
import ironDouble from '../assets/iron_double.png';
import foundrySimple from '../assets/foundry_simple.png';
import anvilTriple from '../assets/the_anvil_triple.png';
import rusticChicken from '../assets/rustic_chicken.png';
import steelFries from '../assets/steel_fries.png';
import foundryIpa from '../assets/foundry_ipa.png';

const PRODUCTS = [
  { id: '1', img: ironDouble, title: 'Iron Double', price: 12.50, desc: 'Doble medallón de 180g de carne madurada, cheddar fundido en forja, cebolla caramelizada al bourbon y nuestro pan artesano.', category: 'Doble', badge: 'Best Seller' },
  { id: '2', img: foundrySimple, title: 'Foundry Simple', price: 9.00, desc: 'El pilar de nuestra fundición. 180g de blend vacuno, lechuga hidropónica, tomate de huerta y pepinillos artesanales.', category: 'Simple' },
  { id: '3', img: anvilTriple, title: 'The Anvil Triple', price: 16.80, desc: 'Para los más audaces. Triple impacto de carne, triple cheddar, panceta ahumada en madera de encino y huevo frito.', category: 'Triple', badge: 'Triple Threat', badgeColor: 'bg-red-600' },
  { id: '4', img: rusticChicken, title: 'Rustic Chicken', price: 11.20, desc: 'Pechuga de pollo de campo con rebozado ultra crujiente, ensalada coleslaw cítrica y alioli de ajo asado.', category: 'Sandwich de Pollo' },
  { id: '5', img: steelFries, title: 'Steel Fries', price: 5.50, desc: 'Papas cortadas a mano, triple cocción para máxima crocancia, sal de mar y hierbas aromáticas.', category: 'Entradas' },
  { id: '6', img: foundryIpa, title: 'Foundry IPA', price: 7.00, desc: 'Nuestra cerveza insignia. Notas cítricas y amargor equilibrado, servida a temperatura de forja (bien fría).', category: 'Cerveza' },
];

const CATEGORIES = ['Todas', 'Simple', 'Doble', 'Triple', 'Bebidas', 'Sandwich de Pollo', 'Cerveza', 'Entradas'];

const Menu: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');
  const { addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                           p.desc.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'Todas' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <Layout>
      <main className="pt-12 pb-24 px-8 max-w-7xl mx-auto brushed-metal min-h-screen">
        {/* Search & Branding Section */}
        <div className="mb-24 text-center">
          <h1 className="font-display text-6xl uppercase text-secondary-container mb-6 tracking-tighter italic">Foundry Menu</h1>
          <div className="max-w-2xl mx-auto relative group">
            <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-on-primary-container z-10">search</span>
            <input 
              className="w-full bg-surface-container-low border-b-2 border-white/10 focus:border-secondary-container focus:ring-0 text-on-surface py-6 pl-16 pr-6 font-display text-2xl uppercase tracking-widest transition-all placeholder:text-on-primary-container/30" 
              placeholder="BUSCAR TU HAMBURGUESA..." 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-24 overflow-x-auto pb-4">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 border-2 transition-colors font-button uppercase ${
                activeCategory === cat 
                  ? 'border-secondary-container bg-secondary-container text-on-secondary-container' 
                  : 'border-white/10 hover:border-secondary-container text-on-surface'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <MenuCard 
                key={p.id}
                {...p}
                onAdd={() => addToCart({ id: p.id, title: p.title, price: p.price, img: p.img, desc: p.desc })}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="font-display text-2xl uppercase text-on-surface-variant">No se encontraron productos</p>
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
};

interface MenuCardProps {
  id: string;
  img: string;
  title: string;
  price: number;
  desc: string;
  badge?: string;
  badgeColor?: string;
  onAdd: () => void;
}

const MenuCard = ({ img, title, price, desc, badge, badgeColor, onAdd }: MenuCardProps) => (
  <article className="bg-surface-container inner-glow rounded-none border border-white/5 group hover:border-secondary-container/50 transition-all duration-500 overflow-hidden flex flex-col h-full">
    <div className="aspect-square overflow-hidden relative">
      <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={img} alt={title} />
      {badge && (
        <div className={`absolute top-4 right-4 ${badgeColor || 'bg-secondary-container'} text-on-secondary-container px-3 py-1 font-button text-xs uppercase italic font-black`}>
          {badge}
        </div>
      )}
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-display text-2xl uppercase text-on-surface group-hover:text-secondary-container transition-colors">{title}</h3>
        <span className="font-display text-2xl text-secondary-container">${price.toFixed(2)}</span>
      </div>
      <p className="font-body text-base text-on-primary-container mb-8 leading-relaxed flex-grow">{desc}</p>
      <button 
        onClick={onAdd}
        className="w-full bg-transparent border-2 border-secondary-container text-secondary-container font-button py-4 uppercase hover:bg-secondary-container hover:text-on-secondary-container transition-all active:scale-95"
      >
        Agregar al pedido
      </button>
    </div>
  </article>
);

export default Menu;
