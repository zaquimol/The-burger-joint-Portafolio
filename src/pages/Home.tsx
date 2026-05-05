import React from 'react';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

// Import images
import heroImg from '../assets/iron_double.png';
import gal1 from '../assets/galer_a_1.png';
import gal2 from '../assets/galer_a_2.png';
import gal3 from '../assets/galer_a_3.png';
import gal4 from '../assets/foundry_simple.png';
import historyImg from '../assets/historia.png';
import ironDouble from '../assets/iron_double.png';
import anvilTriple from '../assets/the_anvil_triple.png';
import steelFries from '../assets/steel_fries.png';

const Home: React.FC = () => {
  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative h-[870px] w-full flex items-center overflow-hidden">
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          src={heroImg} 
          alt="Premium gourmet burger"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <h1 className="font-display text-5xl md:text-7xl uppercase italic text-glow text-secondary-container mb-4 max-w-2xl leading-tight">
            Sabor Forjado a Fuego
          </h1>
          <p className="font-body text-lg md:text-xl text-primary max-w-xl mb-8 leading-relaxed">
            En la fundición de THE BURGER JOINT, cada ingrediente se selecciona por su temple y cada hamburguesa se construye con la precisión de un artesano metalúrgico.
          </p>
          <div className="flex gap-4">
            <Link 
              to="/menu" 
              className="bg-secondary-container text-on-secondary px-8 py-4 font-button rounded-sm uppercase hover:bg-secondary-fixed transition-colors"
            >
              Ver Menú
            </Link>
            <a 
              href="#history-section" 
              className="border-2 border-on-background text-on-background px-8 py-4 font-button rounded-sm uppercase hover:bg-white/10 transition-colors"
            >
              Nuestra Historia
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[gal1, gal2, gal3, gal4].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg group">
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src={img} 
                  alt={`Gallery ${i + 1}`} 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-surface-container-lowest overflow-hidden" id="history-section">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 items-center gap-16">
          <div className="space-y-6">
            <h2 className="font-display text-4xl uppercase text-secondary-container">Tradición de Fundición</h2>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              THE BURGER JOINT no nació en una cocina convencional. Nació entre el estruendo de la maquinaria pesada y el calor de las forjas industriales. Nuestra misión fue clara desde el primer día: aplicar el rigor de la ingeniería a la alquimia de la carne.
            </p>
            <p className="font-body text-base text-on-surface-variant">
              Cada una de nuestras recetas ha sido perfeccionada mediante procesos de prueba y error, tal como se templa el acero, hasta lograr el equilibrio perfecto entre sabor, textura y potencia.
            </p>
            <div className="pt-4">
              <div className="h-1 w-24 bg-secondary-container"></div>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <img className="w-full aspect-[4/3] object-cover" src={historyImg} alt="Industrial restaurant interior" />
            <div className="absolute inset-0 bg-secondary-container/5 mix-blend-overlay"></div>
          </div>
        </div>
      </section>

      {/* Burger Selection */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-4xl uppercase mb-2">Selección de Maestros</h2>
              <div className="h-1 w-20 bg-secondary-container"></div>
            </div>
            <span className="font-display text-xs text-secondary-container uppercase tracking-widest hidden md:block">Ediciones Limitadas</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProductCard 
              img={ironDouble} 
              title="IRON DOUBLE" 
              price="$14.50" 
              desc="Triple carne, cheddar fundido al soplete, cebolla crujiente y salsa secreta." 
            />
            <ProductCard 
              img={anvilTriple} 
              title="THE ANVIL TRIPLE" 
              price="$12.90" 
              desc="Doble smash burger, bacon ahumado en madera de roble y pepinillos artesanales." 
            />
            <ProductCard 
              img={steelFries} 
              title="STEEL FRIES" 
              price="$13.20" 
              desc="Papas rústicas cortadas a mano, doblemente fritas en grasa de buey y sazonadas con sal de mina." 
            />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-surface-container-low brushed-metal">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="font-display text-4xl uppercase text-center mb-16 italic">Veredictos de la Calle</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReviewCard 
              name="Marco Valeri" 
              text="&quot;La Forja es una experiencia religiosa. Nunca había probado una carne con tal profundidad de sabor. El ambiente industrial te hace sentir en un sitio auténtico.&quot;" 
            />
            <ReviewCard 
              name="Elena Ortiz" 
              text="&quot;No es solo una hamburguesa, es artesanía. La atención es rápida y el local tiene una vibra increíble. El alioli de ajo negro es de otro planeta.&quot;" 
            />
            <ReviewCard 
              name="Julian S." 
              text="&quot;Papas rústicas cortadas a mano, doblemente fritas en grasa de buey y sazonadas con sal de mina. Simplemente espectacular.&quot;" 
            />
          </div>
          <div className="flex justify-center mt-12">
            <a 
              href="https://www.google.com/maps/search/THE+BURGER+JOINT+Madrid/@40.4167754,-3.7037902,15z"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-transparent border-2 border-secondary-container text-secondary-container font-button uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary transition-all duration-300 shadow-[0_0_15px_rgba(250,189,0,0.1)]"
            >
              Dejar Reseña
            </a>
          </div>
        </div>
      </section>

      {/* Contact & Map */}
      <section className="py-24 bg-surface-dim" id="contact-section">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl uppercase mb-8">Ubicación y Contacto</h2>
            <div className="space-y-6">
              <ContactInfo icon="location_on" title="Visítanos" text="Calle del Hierro 142, Distrito Industrial, Madrid" />
              <ContactInfo icon="call" title="Llámanos" text="+34 912 345 678" />
              <ContactInfo icon="schedule" title="Horarios" text={["Lun - Jue: 13:00 - 23:00", "Vie - Dom: 13:00 - 01:00"]} />
            </div>
          </div>
          <div className="h-[400px] bg-surface-container rounded-lg overflow-hidden border border-white/10 grayscale contrast-125">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.123!2d-3.703!3d40.416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDI0JzU3LjYiTiAzwrA0MicxMC44Ilc!5e0!3m2!1ses!2ses!4v1620000000000!5m2!1ses!2ses" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </Layout>
  );
};

interface ProductCardProps {
  img: string;
  title: string;
  price: string;
  desc: string;
}

const ProductCard = ({ img, title, price, desc }: ProductCardProps) => (
  <div className="bg-surface-container rounded-lg overflow-hidden border border-white/5 hover:border-secondary-container/50 transition-all duration-300 group">
    <div className="aspect-square overflow-hidden">
      <img className="w-full h-full object-cover group-hover:scale-105 transition-transform" src={img} alt={title} />
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-display text-xl uppercase">{title}</h3>
        <span className="text-secondary-container font-bold">{price}</span>
      </div>
      <p className="text-on-surface-variant text-sm mb-6 font-body">{desc}</p>
      <Link to="/menu" className="block w-full py-3 text-center bg-primary-container text-secondary-container border border-secondary-container font-button uppercase hover:bg-secondary-container hover:text-on-secondary transition-all">
        Pedir Ahora
      </Link>
    </div>
  </div>
);

interface ReviewCardProps {
  name: string;
  text: string;
}

const ReviewCard = ({ name, text }: ReviewCardProps) => (
  <div className="p-8 bg-surface-container-highest/50 backdrop-blur-sm rounded-lg border-l-4 border-secondary-container">
    <div className="flex text-secondary-container mb-4">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
      ))}
    </div>
    <p className="italic text-on-surface mb-6 font-body leading-relaxed" dangerouslySetInnerHTML={{ __html: text }}></p>
    <div className="font-bold uppercase text-xs tracking-widest text-secondary-container">— {name}</div>
  </div>
);

interface ContactInfoProps {
  icon: string;
  title: string;
  text: string | string[];
}

const ContactInfo = ({ icon, title, text }: ContactInfoProps) => (
  <div className="flex items-start gap-4">
    <span className="material-symbols-outlined text-secondary-container">{icon}</span>
    <div>
      <h4 className="font-bold uppercase text-sm mb-1">{title}</h4>
      {Array.isArray(text) ? (
        text.map((t, i) => <p key={i} className="text-on-surface-variant">{t}</p>)
      ) : (
        <p className="text-on-surface-variant">{text}</p>
      )}
    </div>
  </div>
);

export default Home;
