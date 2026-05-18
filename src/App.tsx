import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Instagram, Mail, MessageCircle, X, Menu, ArrowRight, User } from 'lucide-react';

// --- Types ---
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Lumière Silk Foundation",
    price: 68000,
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80",
    category: "Base"
  },
  {
    id: 2,
    name: "Terracota Blush Palette",
    price: 52000,
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80",
    category: "Face"
  },
  {
    id: 3,
    name: "Ocre Matte Lipstick",
    price: 34000,
    image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&w=800&q=80",
    category: "Lips"
  },
  {
    id: 4,
    name: "Nectar Facial Oil",
    price: 85000,
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    category: "Skincare"
  }
];

// --- Components ---

interface HeaderProps {
  onCartOpen: () => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onCartOpen, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled ? 'bg-brand-bg/80 backdrop-blur-md border-brand-divider py-4' : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="container-custom flex justify-between items-center px-12 py-6">
        <button className="md:hidden">
          <Menu size={20} strokeWidth={1.5} />
        </button>
        
        <nav className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <a href="#atelier" className="hover:text-brand-accent transition-colors">Atelier</a>
          <a href="#products" className="hover:text-brand-accent transition-colors">Produtos</a>
          <a href="#about" className="hover:text-brand-accent transition-colors">Sobre</a>
        </nav>

        <a href="/" className="absolute left-1/2 -translate-x-1/2 text-3xl font-serif tracking-[0.3em] font-light uppercase">
          IRINA
        </a>

        <div className="flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium">
          <a href="https://www.instagram.com/imirinabeuty" target="_blank" rel="noopener noreferrer" className="hidden sm:block hover:text-brand-accent transition-colors">
            <Instagram size={18} strokeWidth={1.5} />
          </a>
          <button 
            onClick={onCartOpen}
            className="flex items-center gap-2 hover:text-brand-accent transition-colors relative group"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="bg-brand-text text-white rounded-full w-4 h-4 flex items-center justify-center text-[9px] group-hover:bg-brand-accent transition-colors">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline">Carrinho</span>
          </button>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1527736947477-2790627296c8?auto=format&fit=crop&w=2000&q=90" 
          alt="Editorial Beauty"
          className="w-full h-full object-cover opacity-90 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg/40 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10 pt-20">
        <div className="max-w-2xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] uppercase tracking-[0.3em] font-medium mb-6 text-brand-accent"
          >
            L'Atelier de Beauté
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl leading-[1.1] mb-8 font-light"
          >
            A Essência do <br />
            <span className="italic font-serif">Minimalismo</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg opacity-80"
          >
            Fórmulas táteis, ingredientes orgânicos e uma visão editorial da beleza moderna. Redescubra o seu brilho natural.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#products" className="btn-ghost text-center inline-block">Explorar Coleção</a>
            <a href="#atelier" className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold group pt-4 sm:pt-0">
              Agendar Atelier <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col items-end gap-2 rotate-90 origin-right translate-y-12">
        <span className="text-[8px] uppercase tracking-[0.5em] opacity-40 font-bold whitespace-nowrap">Scroll Down</span>
        <div className="w-12 h-[1px] bg-brand-text/20"></div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
  addToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="aspect-[4/5] overflow-hidden bg-brand-clay/10 relative mb-6">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-text/0 group-hover:bg-brand-text/5 transition-colors duration-500"></div>
        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 w-full bg-brand-text text-white py-4 text-[10px] uppercase tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-medium"
        >
          Adicionar ao Carrinho
        </button>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-brand-accent mb-1">{product.category}</p>
          <h3 className="text-xl font-light mb-2">{product.name}</h3>
        </div>
        <span className="text-sm font-light opacity-60">{product.price.toLocaleString('pt-AO')} Kz</span>
      </div>
    </motion.div>
  );
};

const ProductsGrid = ({ addToCart }: { addToCart: (p: Product) => void }) => {
  return (
    <section id="products" className="py-spacing-section">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-light mb-6 uppercase tracking-tight">Coleção <span className="italic font-serif">Sazonal</span></h2>
            <p className="text-lg font-light leading-relaxed opacity-70">
              Ingredientes purificados e texturas leves desenhadas para a mulher contemporânea.
            </p>
          </div>
          <a href="#" className="text-[10px] uppercase tracking-widest font-bold border-b border-brand-text pb-1 hover:text-brand-accent hover:border-brand-accent transition-all">Ver tudo</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {PRODUCTS.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

const AtelierSection = () => {
  const whatsappMsg = encodeURIComponent("Olá, gostaria de solicitar um orçamento para serviços de maquilhagem com a Irina Beauty.");
  
  return (
    <section id="atelier" className="py-spacing-section bg-brand-clay/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-divider/20 -skew-x-12 translate-x-1/2"></div>
      
      <div className="container-custom grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] translate-y-12">
              <img 
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80" 
                alt="Makeup Session" 
                className="w-full h-full object-cover grayscale-[0.3]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4]">
              <img 
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80" 
                alt="Brushes" 
                className="w-full h-full object-cover grayscale-[0.3]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-[10px] uppercase tracking-[0.3em] font-medium mb-6 text-brand-accent">Serviços Exclusivos</p>
          <h2 className="text-4xl md:text-6xl font-light mb-10 leading-tight">Atelier de <br /><span className="italic font-serif text-brand-accent">Maquilhagem</span></h2>
          <p className="text-lg font-light leading-relaxed mb-12 opacity-80">
            Oferecemos uma experiência personalizada no nosso atelier, focada em realçar a sua beleza natural com técnicas editoriais de luxo. Perfeito para eventos, casamentos ou editoriais de moda.
          </p>

          <div className="flex flex-col gap-6">
            <div className="divider opacity-50"></div>
            <div className="flex justify-between items-center group cursor-pointer py-4 overflow-hidden">
              <span className="text-sm uppercase tracking-[0.2em]">Maquilhagem Editorial</span>
              <span className="text-xs italic opacity-40 group-hover:-translate-x-2 transition-transform">Sob consulta</span>
            </div>
            <div className="divider opacity-50"></div>
            <div className="flex justify-between items-center group cursor-pointer py-4 overflow-hidden">
              <span className="text-sm uppercase tracking-[0.2em]">Bridal Atelier</span>
              <span className="text-xs italic opacity-40 group-hover:-translate-x-2 transition-transform">Sob consulta</span>
            </div>
            <div className="divider opacity-50"></div>

            <div className="mt-10 flex flex-col sm:flex-row gap-6">
              <a 
                href={`https://wa.me/?text=${whatsappMsg}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-ghost flex items-center justify-center gap-3 bg-brand-text text-white hover:bg-brand-accent"
              >
                <MessageCircle size={14} /> Solicitar via WhatsApp
              </a>
              <a 
                href="mailto:contato@irinabeauty.com?subject=Orçamento - Irina Beauty" 
                className="btn-ghost flex items-center justify-center gap-3"
              >
                <Mail size={14} /> Enviar E-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface CartSlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemove: (id: number) => void;
}

const CartSlideOver: React.FC<CartSlideOverProps> = ({ isOpen, onClose, cartItems, onRemove }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-text/30 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-bg z-[70] p-10 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12 border-b border-brand-divider pb-4">
              <div className="flex items-baseline gap-4">
                <h2 className="text-xl font-serif">Carrinho</h2>
                <span className="text-[10px] uppercase tracking-widest opacity-40">{cartItems.length} Itens</span>
              </div>
              <button onClick={onClose} className="hover:rotate-90 transition-transform">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={48} strokeWidth={0.5} className="mb-4" />
                  <p className="text-sm uppercase tracking-widest">O seu carrinho está vazio</p>
                </div>
              ) : (
                <div className="flex flex-col gap-8">
                  {cartItems.map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="flex gap-6">
                      <div className="w-24 aspect-[3/4] overflow-hidden bg-brand-clay/10">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm tracking-wide font-medium">{item.name}</h4>
                          <p className="text-xs text-brand-accent mt-1">{item.category}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-light opacity-60">{item.price.toLocaleString('pt-AO')} Kz</span>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-[10px] uppercase tracking-widest text-red-800 opacity-60 hover:opacity-100 transition-opacity"
                          >
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-12 pt-10 border-t border-brand-divider">
              <div className="flex justify-between items-end mb-8">
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">Total</span>
                <span className="text-2xl font-light">{total.toLocaleString('pt-AO')} Kz</span>
              </div>
              <button className="w-full bg-brand-text text-white py-5 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-brand-accent transition-colors">
                Finalizar Compra
              </button>
              <p className="text-center text-[10px] opacity-40 mt-6 uppercase tracking-widest">Envio Grátis em encomendas superiores a 100.000 Kz</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = () => {
  return (
    <footer className="h-[100px] border-t border-brand-divider px-12 flex items-center justify-between text-[9px] uppercase tracking-[0.3em] font-medium bg-brand-bg">
      <div className="flex gap-8">
        <span>© 2026 Irina Beauty. Todos os direitos reservados.</span>
        <a href="#" className="hover:text-brand-accent transition-colors">Privacidade</a>
      </div>
      <div className="flex items-center gap-8">
        <a href="https://www.instagram.com/imirinabeuty" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-brand-accent transition-all font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span>
          @imirinabeuty
        </a>
        <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">Facebook</a>
        <a href="#" className="opacity-40 hover:opacity-100 transition-opacity">Pinterest</a>
      </div>
    </footer>
  );
};

export default function App() {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems(prev => [...prev, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => {
      const idx = prev.findIndex(item => item.id === id);
      if (idx > -1) {
        const newArr = [...prev];
        newArr.splice(idx, 1);
        return newArr;
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      <Header onCartOpen={() => setIsCartOpen(true)} cartCount={cartItems.length} />
      
      <main>
        <Hero />
        <ProductsGrid addToCart={addToCart} />
        
        {/* About Section - Brief Branded Break */}
        <section id="about" className="py-spacing-section text-center bg-brand-text text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center pointer-events-none">
            <span className="text-[25vw] font-serif italic whitespace-nowrap">Irina Beauty</span>
          </div>
          <div className="container-custom relative z-10">
            <span className="text-[10px] uppercase tracking-[0.4em] mb-12 block opacity-60">Nossa Filosofia</span>
            <h2 className="text-3xl md:text-5xl font-serif leading-relaxed max-w-4xl mx-auto italic">
              "A beleza não é sobre esconder, mas sim sobre iluminar a verdade que já existe em cada traço."
            </h2>
            <div className="mt-16 w-20 h-[1px] bg-white/20 mx-auto"></div>
          </div>
        </section>

        <AtelierSection />
      </main>

      <Footer />
      
      <CartSlideOver 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onRemove={removeFromCart} 
      />
    </div>
  );
}
