import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';

const Order: React.FC = () => {
  const { cart, updateQty, total } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup' | 'dine-in'>('delivery');
  const [tableNumber, setTableNumber] = useState('');

  const shippingCost = deliveryMethod === 'delivery' ? 2.50 : 0;
  const finalTotal = total + shippingCost;

  const handleWhatsAppOrder = () => {
    const itemsText = cart.map(item => `- ${item.qty}x ${item.title} ($${(item.price * item.qty).toFixed(2)})`).join('%0A');
    const methodText = deliveryMethod === 'delivery' ? 'Delivery' : deliveryMethod === 'pickup' ? 'Pasar a buscar' : `En el local (Mesa: ${tableNumber})`;
    const text = `Hola THE BURGER JOINT! Me gustaría realizar un pedido:%0A%0A${itemsText}%0A%0A*Método:* ${methodText}%0A*Total:* $${finalTotal.toFixed(2)}`;
    window.open(`https://wa.me/34912345678?text=${text}`, '_blank');
  };

  return (
    <Layout>
      <main className="pt-12 pb-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <section className="brushed-metal bg-surface-container p-6 border-l-4 border-secondary-container">
              <h2 className="font-display text-3xl mb-8 uppercase tracking-tighter text-secondary">Tu Selección</h2>
              <div className="space-y-4">
                {cart.length > 0 ? (
                  cart.map(item => (
                    <OrderItem 
                      key={item.id}
                      img={item.img} 
                      title={item.title} 
                      desc={item.desc} 
                      qty={item.qty} 
                      price={`$${(item.price * item.qty).toFixed(2)}`}
                      onUpdate={(newQty) => updateQty(item.id, newQty)}
                    />
                  ))
                ) : (
                  <p className="text-on-surface-variant font-display uppercase tracking-widest text-center py-10">No hay productos en tu pedido</p>
                )}
              </div>
            </section>

            <section className="brushed-metal bg-surface-container p-6">
              <h2 className="font-display text-2xl mb-6 uppercase tracking-tighter text-secondary">Extra Foundry Components</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ExtraItem label="Extra Cheese Smelt" price="+$1.50" />
                <ExtraItem label="Secret Foundry Sauce" price="+$0.75" />
                <ExtraItem label="Caramelized Onions" price="+$1.00" />
                <ExtraItem label="Smoked Jalapeños" price="+$1.20" />
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <section className="brushed-metal bg-surface-container p-6 border-t-4 border-secondary-container">
              <h2 className="font-display text-2xl mb-6 uppercase tracking-tighter text-secondary">Método de Entrega</h2>
              <div className="space-y-3">
                <DeliveryOption 
                  id="delivery" 
                  label="Delivery" 
                  desc="Llevamos la fundición a tu puerta." 
                  checked={deliveryMethod === 'delivery'} 
                  onChange={() => setDeliveryMethod('delivery')}
                />
                <DeliveryOption 
                  id="pickup" 
                  label="Pasar a buscar" 
                  desc="Listo en el mostrador." 
                  checked={deliveryMethod === 'pickup'} 
                  onChange={() => setDeliveryMethod('pickup')}
                />
                <DeliveryOption 
                  id="dine-in" 
                  label="En el local" 
                  desc="Directo a tu mesa." 
                  checked={deliveryMethod === 'dine-in'} 
                  onChange={() => setDeliveryMethod('dine-in')}
                />
              </div>
              
              {deliveryMethod === 'dine-in' && (
                <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="space-y-2">
                    <label className="text-xs font-button text-on-surface-variant uppercase">Número de mesa</label>
                    <input 
                      className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-secondary-container focus:ring-0 text-on-surface font-button py-3" 
                      placeholder="EJ: MESA 04" 
                      type="text" 
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </section>

            <section className="brushed-metal bg-surface-container p-6">
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span className="font-button uppercase">Subtotal</span>
                  <span className="font-display text-xl">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span className="font-button uppercase">Envío / Componentes</span>
                  <span className="font-display text-xl">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between items-center">
                  <span className="font-display text-2xl uppercase text-on-surface">Total</span>
                  <span className="font-display text-4xl text-secondary">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <button 
                onClick={handleWhatsAppOrder}
                disabled={cart.length === 0}
                className="w-full bg-secondary-container text-on-secondary py-5 flex items-center justify-center gap-3 font-button text-base uppercase tracking-widest hover:bg-amber-400 transition-all active:scale-95 shadow-[0_4px_15px_rgba(250,189,0,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.483 8.413-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.308 1.654zm6.757-4.791c1.512.898 3.226 1.371 4.981 1.372h.005c5.451 0 9.887-4.436 9.889-9.888.001-2.641-1.03-5.124-2.903-6.997-1.872-1.871-4.354-2.901-6.993-2.902-5.452 0-9.887 4.437-9.89 9.888-.001 1.774.475 3.503 1.378 5.017l-.923 3.37 3.461-.908zm11.387-5.477c-.31-.156-1.834-.905-2.112-1.006-.277-.101-.48-.151-.68.151-.201.302-.777 1.006-.951 1.207-.174.201-.349.227-.659.071-.31-.156-1.31-.482-2.494-1.538-.922-.822-1.544-1.838-1.724-2.14-.181-.302-.019-.466.136-.62.14-.139.31-.363.465-.544.156-.181.207-.31.31-.517.103-.207.052-.388-.026-.543-.077-.156-.68-1.636-.931-2.24-.245-.589-.493-.51-.68-.519-.176-.01-.377-.012-.578-.012-.201 0-.528.075-.804.377-.277.302-1.056 1.032-1.056 2.516 0 1.485 1.081 2.92 1.232 3.121.151.201 2.126 3.246 5.152 4.553.719.311 1.282.496 1.719.636.722.231 1.38.198 1.9.121.579-.086 1.834-.751 2.091-1.478.258-.727.258-1.353.181-1.478-.077-.125-.282-.201-.592-.356z"/>
                </svg>
                Enviar pedido por WhatsApp
              </button>
              <p className="text-center text-[10px] text-on-surface-variant mt-4 uppercase tracking-widest opacity-50">Transacción Segura · Foundry Protocol v1.4</p>
            </section>
          </div>
        </div>
      </main>
    </Layout>
  );
};

interface OrderItemProps {
  img: string;
  title: string;
  desc: string;
  qty: number;
  price: string;
  onUpdate: (newQty: number) => void;
}

const OrderItem = ({ img, title, desc, qty, price, onUpdate }: OrderItemProps) => (
  <div className="flex items-center gap-4 p-4 bg-surface-container-low border border-white/5">
    <img src={img} alt={title} className="w-24 h-24 object-cover rounded-none" />
    <div className="flex-1">
      <h3 className="font-display text-xl text-on-surface uppercase tracking-tight">{title}</h3>
      <p className="text-xs text-on-surface-variant">{desc}</p>
    </div>
    <div className="flex items-center gap-3">
      <button 
        onClick={() => onUpdate(qty - 1)}
        className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:border-secondary transition-colors"
      >
        <span className="material-symbols-outlined text-sm">remove</span>
      </button>
      <span className="font-display text-xl text-on-surface w-6 text-center">{qty}</span>
      <button 
        onClick={() => onUpdate(qty + 1)}
        className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:border-secondary transition-colors"
      >
        <span className="material-symbols-outlined text-sm">add</span>
      </button>
    </div>
    <div className="text-right ml-4">
      <span className="font-display text-xl text-secondary">{price}</span>
    </div>
  </div>
);

interface ExtraItemProps {
  label: string;
  price: string;
}

const ExtraItem = ({ label, price }: ExtraItemProps) => (
  <label className="flex items-center gap-3 p-4 bg-surface-container-lowest border border-white/5 cursor-pointer group">
    <input className="w-5 h-5 bg-black border-outline-variant text-secondary-container focus:ring-secondary-container" type="checkbox" />
    <span className="flex-1 font-button text-on-surface group-hover:text-secondary transition-colors uppercase">{label}</span>
    <span className="text-secondary-container font-display text-xl">{price}</span>
  </label>
);

interface DeliveryOptionProps {
  id: string;
  label: string;
  desc: string;
  checked?: boolean;
  onChange: () => void;
}

const DeliveryOption = ({ id, label, desc, checked, onChange }: DeliveryOptionProps) => (
  <label className="flex items-center gap-4 p-4 bg-surface-container-low border border-white/5 cursor-pointer has-[:checked]:border-secondary-container">
    <input checked={checked} onChange={onChange} className="w-5 h-5 bg-black border-outline-variant text-secondary-container focus:ring-secondary-container" name="delivery" type="radio" value={id} />
    <div className="flex flex-col">
      <span className="font-button text-on-surface uppercase">{label}</span>
      <span className="text-xs text-on-surface-variant">{desc}</span>
    </div>
  </label>
);

export default Order;
