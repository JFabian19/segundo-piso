import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Plus, Minus, ChevronRight, X, Trash2, Utensils, Facebook, Instagram, MapPin, Loader2, Gift, Star, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchSheetData, submitSheetData, SheetDish, SheetCategory, SHEET_ID } from './services/googleSheets';
import { DEFAULT_MENU_DATA } from './data/menuData';

// ==========================================
// 📋 CONFIGURACIÓN DE SEGUNDO PISO
// ==========================================
const RESTAURANTE_NAME = "Segundo Piso";
const RESTAURANTE_SLOGAN = "Sabor que te hace subir";
const WHATSAPP_NUMBER = "51920851996";
const FACEBOOK_URL = "https://facebook.com";
const INSTAGRAM_URL = "https://instagram.com/segundopiso_oficial";
const TIKTOK_URL = "https://tiktok.com/@segundopiso_oficial";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Jr.+Castilla+312+mz+B+lote+21+Lurin";
const DIRECCION_TEXT = "Jr. Castilla 312, mz B, lote 21 (Ref: entrada Boulevard Lurín)";
const LOGO_PATH = "/logo.jpeg";
const BANNER_PATH = "/banner.jpg";
const MARQUEE_TEXT = "🍔 SABOR QUE TE HACE SUBIR • HAMBURGUESAS, PERROS, PEPITOS Y MUCHO MÁS • ¡PIDE POR WHATSAPP Y SUBE AL SEGUNDO PISO! 🔥";
const BIRTHDAY_COPY = "🎉 ¡Registra tu cumpleaños y sube de nivel con una sorpresa especial de Segundo Piso! 🍔🎁";
// ==========================================

const LOCAL_IMAGES: Record<string, string> = {};

interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

interface CartItem {
  nombre: string;
  precio: string;
  cantidad: number;
}

// Icono personalizado para TikTok
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.91 1.62h.01V7.22a4.86 4.86 0 0 1-1.01-.53z" />
  </svg>
);

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // States for Birthday Form
  const [showBirthdayForm, setShowBirthdayForm] = useState(false);
  const [isSubmittingBirthday, setIsSubmittingBirthday] = useState(false);
  const [birthdaySuccess, setBirthdaySuccess] = useState(false);
  const [birthdayData, setBirthdayData] = useState({
    nombre: '',
    telefono: '',
    fechaNacimiento: '',
    distrito: '',
    correo: ''
  });

  // States for Review Form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewData, setReviewData] = useState({
    estrellasMozo: 0,
    estrellasComida: 0,
    comentario: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!SHEET_ID) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const [cats, dishes] = await Promise.all([
          fetchSheetData<SheetCategory>('Categorías'),
          fetchSheetData<SheetDish>('Platos')
        ]);

        if (cats.length === 0 && dishes.length === 0) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const formattedCategories: Category[] = cats.map(c => ({
          id: c.nombre.toLowerCase().replace(/\s+/g, '-'),
          nombre: c.nombre,
          items: dishes
            .filter(d => d.categoría === c.nombre)
            .map(d => ({
              nombre: d['nombre del plato'],
              descripcion: d.descripción,
              precio: d.precio,
              imagen: LOCAL_IMAGES[d['nombre del plato']] || d['URL de imagen'] || null
            }))
        }));

        setCategories(formattedCategories);
        if (formattedCategories.length > 0) {
          setActiveCategory(formattedCategories[0].id);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        setCategories(DEFAULT_MENU_DATA);
        if (DEFAULT_MENU_DATA.length > 0) {
          setActiveCategory(DEFAULT_MENU_DATA[0].id);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.cantidad, 0), [cart]);

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(i => i.nombre === dish.nombre && i.precio === dish.precio);
      if (existing) {
        return prev.map(i =>
          (i.nombre === dish.nombre && i.precio === dish.precio)
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...prev, { nombre: dish.nombre, precio: dish.precio, cantidad: 1 }];
    });
  };

  const updateQuantity = (nombre: string, precio: string, delta: number) => {
    setCart(prev =>
      prev
        .map(i => {
          if (i.nombre === nombre && i.precio === precio) {
            const newQty = i.cantidad + delta;
            return newQty > 0 ? { ...i, cantidad: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const cleanPrice = item.precio.replace(/^[^\d]*/, '');
      const num = parseFloat(cleanPrice) || 0;
      return acc + num * item.cantidad;
    }, 0);
  };

  const sendToWhatsApp = () => {
    const total = calculateTotal();
    let message = `*¡Hola ${RESTAURANTE_NAME}! Deseo realizar un pedido:*\n\n`;
    cart.forEach(item => {
      message += `• ${item.cantidad} x ${item.nombre} (${item.precio})\n`;
    });
    message += `\n*TOTAL: S/.${total.toFixed(2)}*\n\n_Sabor que te hace subir 🔥_`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`cat-${catId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBirthdaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBirthday(true);
    const success = await submitSheetData('Cumpleaños', {
      timestamp: new Date().toLocaleString('es-PE'),
      nombre: birthdayData.nombre,
      telefono: birthdayData.telefono,
      fechaNacimiento: birthdayData.fechaNacimiento,
      distrito: birthdayData.distrito,
      correo: birthdayData.correo || 'No indicado'
    });
    
    setIsSubmittingBirthday(false);
    if (success) {
      setBirthdaySuccess(true);
      setTimeout(() => {
        setShowBirthdayForm(false);
        setBirthdaySuccess(false);
        setBirthdayData({ nombre: '', telefono: '', fechaNacimiento: '', distrito: '', correo: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tus datos. Por favor, inténtalo de nuevo.");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewData.estrellasMozo === 0 || reviewData.estrellasComida === 0) {
      alert("Por favor califica ambas opciones con estrellas.");
      return;
    }

    setIsSubmittingReview(true);
    const success = await submitSheetData('Reseñas', {
      timestamp: new Date().toLocaleString('es-PE'),
      estrellasMozo: reviewData.estrellasMozo,
      estrellasComida: reviewData.estrellasComida,
      comentario: reviewData.comentario || 'Sin comentarios'
    });
    
    setIsSubmittingReview(false);
    if (success) {
      setReviewSuccess(true);
      setTimeout(() => {
        setShowReviewForm(false);
        setReviewSuccess(false);
        setReviewData({ estrellasMozo: 0, estrellasComida: 0, comentario: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tu reseña. Por favor, inténtalo de nuevo.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#111111] text-white">
        <Loader2 className="w-12 h-12 text-[#E21B23] animate-spin mb-4" />
        <p className="font-slogan text-[#F6B512] font-bold tracking-widest uppercase text-sm">Cargando la carta del Segundo Piso...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-[#111111] text-white min-h-screen relative shadow-2xl overflow-hidden flex flex-col font-sans border-x border-zinc-800">
      
      {/* Top Header */}
      <header className="sticky top-0 bg-[#080808]/95 backdrop-blur-md z-50 px-4 py-3 flex justify-between items-center border-b border-zinc-800/80">
        <div className="flex items-center gap-3">
          {LOGO_PATH ? (
            <img 
              src={LOGO_PATH} 
              alt={RESTAURANTE_NAME} 
              className="w-11 h-11 object-cover rounded-full border-2 border-[#F6B512] shadow-md shrink-0" 
            />
          ) : (
            <div className="w-11 h-11 bg-[#E21B23] rounded-full flex items-center justify-center font-title font-black italic text-xl text-white">SP</div>
          )}
          <div className="flex flex-col items-start">
            <h1 className="font-title text-[24px] font-black italic uppercase text-white leading-none tracking-wide">
              {RESTAURANTE_NAME}
            </h1>
            <span className="font-slogan text-[11px] text-[#F6B512] font-bold uppercase tracking-wider mt-0.5">
              {RESTAURANTE_SLOGAN}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {INSTAGRAM_URL && (
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 bg-zinc-900 border border-zinc-700/80 rounded-full flex items-center justify-center text-[#F6B512] hover:text-[#E21B23] transition-colors"
              title="Instagram"
            >
              <Instagram size={18} />
            </motion.a>
          )}

          {TIKTOK_URL && (
            <motion.a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 bg-zinc-900 border border-zinc-700/80 rounded-full flex items-center justify-center text-[#F6B512] hover:text-[#E21B23] transition-colors"
              title="TikTok"
            >
              <TikTokIcon size={18} />
            </motion.a>
          )}

          {MAPS_URL && (
            <motion.a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 bg-zinc-900 border border-zinc-700/80 rounded-full flex items-center justify-center text-[#F6B512] hover:text-[#E21B23] transition-colors"
              title="Google Maps"
            >
              <MapPin size={18} />
            </motion.a>
          )}

          <motion.div
            onClick={() => cartCount > 0 && setShowSummary(true)}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 bg-[#E21B23] rounded-full flex items-center justify-center relative cursor-pointer shadow-md shadow-[#E21B23]/30"
          >
            <ShoppingBag size={18} className="text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-4.5 bg-[#F6B512] text-[#080808] rounded-full text-[10px] font-black italic flex items-center justify-center px-1 border border-[#080808]">
                {cartCount}
              </span>
            )}
          </motion.div>
        </div>
      </header>

      {/* Marquee Banner */}
      <div className="w-full bg-[#E21B23] py-2 overflow-hidden flex items-center shadow-inner">
        <div className="animate-marquee flex gap-6 text-white font-slogan font-extrabold text-[12px] tracking-wider uppercase whitespace-nowrap">
          {[...Array(8)].map((_, i) => (
            <span key={i}>{MARQUEE_TEXT}</span>
          ))}
        </div>
      </div>

      {/* Birthday Promo Banner */}
      <div className="px-4 pt-3">
        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          animate={{ 
            boxShadow: ["0px 0px 0px 0px rgba(246,181,18,0.6)", "0px 0px 16px 6px rgba(246,181,18,0)", "0px 0px 0px 0px rgba(246,181,18,0)"] 
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={() => setShowBirthdayForm(true)}
          className="w-full bg-gradient-to-r from-[#080808] via-zinc-900 to-[#080808] text-white py-3 px-4 rounded-2xl flex items-center justify-center gap-3 font-slogan font-bold text-[12px] uppercase tracking-wide border-2 border-[#F6B512] relative overflow-hidden group text-center"
        >
          <div className="absolute inset-0 shimmer opacity-20 pointer-events-none"></div>
          <Gift size={20} className="text-[#F6B512] animate-bounce shrink-0" />
          <span className="leading-tight text-zinc-100">
            {BIRTHDAY_COPY}
          </span>
        </motion.button>
      </div>

      {/* Hero Banner */}
      <div className="px-4 pt-3 pb-2">
        <div className="relative w-full rounded-2xl overflow-hidden shadow-xl aspect-[16/9] border-2 border-zinc-800 bg-zinc-900 group">
          {BANNER_PATH ? (
            <img 
              src={BANNER_PATH} 
              alt="Segundo Piso Banner" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#E21B23]/20 to-[#F6B512]/20">
              <span className="font-title font-black italic text-2xl text-[#F6B512]">SABOR QUE TE HACE SUBIR</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80"></div>
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span className="font-title font-black italic uppercase text-lg text-white drop-shadow-md">🔥 Fast Food Urbano</span>
            <span className="bg-[#E21B23] text-white text-[11px] font-slogan font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">Lurín</span>
          </div>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="px-4 py-2 sticky top-[65px] bg-[#111111]/95 backdrop-blur-md z-40 overflow-x-auto no-scrollbar border-b border-zinc-800">
        <div className="flex gap-2 w-max py-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-[13px] font-title font-black italic uppercase tracking-wider whitespace-nowrap transition-all duration-200 border
                ${activeCategory === cat.id
                  ? 'bg-[#E21B23] text-white border-[#E21B23] shadow-lg shadow-[#E21B23]/30 scale-105'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-[#F6B512]/50 hover:text-[#F6B512]'
                }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* Main Dishes List */}
      <main className="flex-1 overflow-y-auto pb-32 px-4 pt-4">
        {categories.map(cat => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-8 scroll-mt-28">
            
            {/* Category Header with Red Brush Stroke Accent */}
            <div className="mb-4 pt-1">
              <div className="inline-block bg-[#E21B23] px-4 py-1.5 rounded-lg transform -skew-x-6 shadow-md border-l-4 border-[#F6B512]">
                <h3 className="font-title font-black italic uppercase text-white text-[24px] tracking-wider leading-none transform skew-x-6">
                  {cat.nombre}
                </h3>
              </div>
            </div>

            {/* Dish Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cat.items.map((dish, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -2 }}
                  className="bg-[#080808] rounded-2xl p-3.5 flex flex-col justify-between border border-zinc-800/90 shadow-md relative overflow-hidden group hover:border-[#F6B512]/50 transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-title font-extrabold italic uppercase text-[#F6B512] text-[19px] leading-tight flex-1">
                      {dish.nombre}
                    </h4>
                    
                    {/* Price Medallion */}
                    <div className="price-medallion px-3 py-1 text-center shrink-0 flex items-center justify-center min-w-[64px]">
                      <span className="text-[16px] leading-none tracking-tight">
                        {dish.precio}
                      </span>
                    </div>
                  </div>

                  {dish.descripcion && (
                    <p className="font-slogan text-[14px] text-zinc-300 leading-snug mb-3 font-normal">
                      {dish.descripcion}
                    </p>
                  )}

                  <div className="flex items-center justify-end mt-auto pt-1">
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => addToCart(dish)}
                      className="bg-[#E21B23] hover:bg-red-700 text-white px-3.5 py-1.5 rounded-xl font-title font-black italic uppercase text-[14px] flex items-center gap-1.5 shadow-md shadow-[#E21B23]/30 transition-colors"
                    >
                      <span>Agregar</span>
                      <Plus size={16} strokeWidth={3} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}

        {/* Review Banner */}
        <section className="mt-8 mb-6 border border-zinc-800 bg-gradient-to-b from-zinc-900 to-[#080808] rounded-2xl p-5 text-center shadow-lg relative overflow-hidden">
          <div className="w-12 h-12 bg-[#E21B23]/10 border border-[#E21B23]/30 rounded-full flex items-center justify-center mx-auto mb-2">
            <Star size={24} className="text-[#F6B512] fill-[#F6B512]" />
          </div>
          <h3 className="font-title font-black italic uppercase text-[#F6B512] text-[24px] leading-tight mb-1">
            ¿Qué tal tu experiencia en Segundo Piso?
          </h3>
          <p className="font-slogan text-[13px] text-zinc-400 mb-4 px-2">
            Tu opinión nos ayuda a mantener el verdadero sabor urbano.
          </p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowReviewForm(true)}
            className="bg-[#E21B23] text-white px-6 py-3 rounded-xl font-title font-black italic uppercase tracking-wider text-base shadow-lg shadow-[#E21B23]/30 flex items-center justify-center gap-2 mx-auto w-full"
          >
            <Star size={18} className="fill-white" />
            Dejar una Reseña
          </motion.button>
        </section>

        {/* Footer */}
        <footer className="mt-8 pt-8 pb-8 border-t border-zinc-800 flex flex-col items-center justify-center text-center">
          {LOGO_PATH && (
            <img 
              src={LOGO_PATH} 
              alt={RESTAURANTE_NAME} 
              className="w-24 h-24 object-cover rounded-full border-2 border-[#F6B512] shadow-xl mb-3" 
            />
          )}
          <p className="font-title font-black italic text-2xl text-[#E21B23] uppercase mb-1">{RESTAURANTE_NAME}</p>
          <p className="font-slogan font-bold text-xs text-[#F6B512] uppercase tracking-widest mb-4">"{RESTAURANTE_SLOGAN}"</p>
          
          <div className="flex flex-col items-center gap-1.5 text-xs text-zinc-400 mb-6 font-slogan">
            <p className="flex items-center gap-1">
              <MapPin size={14} className="text-[#E21B23]" />
              <span>{DIRECCION_TEXT}</span>
            </p>
            <p className="flex items-center gap-1">
              <Phone size={14} className="text-[#F6B512]" />
              <span>WhatsApp: +{WHATSAPP_NUMBER}</span>
            </p>
          </div>

          <div className="flex gap-4 mb-6">
            {INSTAGRAM_URL && (
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 hover:text-[#F6B512] transition-colors">
                <Instagram size={20} />
              </a>
            )}
            {TIKTOK_URL && (
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 hover:text-[#F6B512] transition-colors">
                <TikTokIcon size={20} />
              </a>
            )}
            {FACEBOOK_URL && (
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-300 hover:text-[#F6B512] transition-colors">
                <Facebook size={20} />
              </a>
            )}
          </div>

          <p className="text-[11px] text-zinc-500 font-medium">© 2026 Segundo Piso. Todos los derechos reservados.</p>
        </footer>

        {/* Developer Branding */}
        <div className="bg-[#080808] py-5 flex flex-col items-center justify-center border-t border-zinc-900">
          <p className="text-[9px] font-bold tracking-[0.2em] uppercase mb-1 opacity-50 text-zinc-400">Digital Menu Experience</p>
          <motion.a 
            href="https://tymasolutions.lat/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-bold text-xs tracking-tight group cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-zinc-300 group-hover:text-[#00BFFF] transition-colors duration-200">Hecho por Tyma</span>
            <span className="text-[#00BFFF] group-hover:text-white transition-colors duration-200">Solutions</span>
          </motion.a>
        </div>
      </main>

      {/* Fixed Bottom Cart Bar */}
      <AnimatePresence>
        {cartCount > 0 && !showSummary && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 w-full max-w-md p-4 z-50"
          >
            <div className="glass rounded-2xl p-3.5 flex items-center justify-between border border-[#F6B512]/40 shadow-2xl bg-[#080808]/95">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#E21B23] rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg shadow-[#E21B23]/40">
                  <ShoppingBag size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-slogan">Tu Pedido</p>
                  <p className="font-title font-black italic text-[#F6B512] text-lg leading-tight">{cartCount} Ítems</p>
                </div>
              </div>
              <button
                onClick={() => setShowSummary(true)}
                className="bg-[#E21B23] hover:bg-red-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-title font-black italic uppercase text-sm shadow-lg shadow-[#E21B23]/40 transition-transform active:scale-95"
              >
                Ver Pedido
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Summary Modal */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end justify-center p-0"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-[#080808] border-t-2 border-[#F6B512] w-full max-w-md rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto text-white"
            >
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-zinc-800">
                <h2 className="font-title font-black italic uppercase text-2xl text-[#F6B512]">Tu Pedido</h2>
                <button
                  onClick={() => setShowSummary(false)}
                  className="w-9 h-9 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div
                    key={`${item.nombre}-${item.precio}`}
                    className="flex items-center gap-3 bg-zinc-900/90 p-3 rounded-xl border border-zinc-800"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-title font-black italic text-[#F6B512] uppercase text-base truncate">{item.nombre}</h4>
                      <p className="font-title font-bold text-xs text-white">{item.precio}</p>
                    </div>
                    <div className="flex items-center gap-2 bg-[#080808] px-2.5 py-1 rounded-lg border border-zinc-700">
                      <button onClick={() => updateQuantity(item.nombre, item.precio, -1)} className="text-zinc-400 hover:text-white">
                        <Minus size={14} />
                      </button>
                      <span className="font-title font-black text-sm w-4 text-center text-[#F6B512]">{item.cantidad}</span>
                      <button onClick={() => updateQuantity(item.nombre, item.precio, 1)} className="text-[#E21B23] hover:text-red-400">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => updateQuantity(item.nombre, item.precio, -item.cantidad)}
                      className="text-red-500 hover:text-red-400 ml-1 p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-zinc-800 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-title font-black italic uppercase text-lg text-zinc-300">Total a pagar</h3>
                  <h3 className="font-title font-black italic text-2xl text-[#F6B512]">S/.{calculateTotal().toFixed(2)}</h3>
                </div>
              </div>

              <button
                onClick={sendToWhatsApp}
                className="w-full bg-[#25D366] hover:bg-emerald-600 text-white py-3.5 rounded-xl flex items-center justify-center gap-2 font-title font-black italic uppercase text-base shadow-xl shadow-green-900/30 transition-transform active:scale-95"
              >
                Enviar Pedido a WhatsApp 🔥
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Birthday Modal */}
      <AnimatePresence>
        {showBirthdayForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#080808] border-2 border-[#F6B512] w-full max-w-sm rounded-2xl p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto text-white"
            >
              <button
                onClick={() => setShowBirthdayForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-amber-500/10 border border-[#F6B512] rounded-full flex items-center justify-center mb-2">
                  <Gift size={24} className="text-[#F6B512]" />
                </div>
                <h2 className="font-title font-black italic uppercase text-2xl text-[#F6B512] leading-none mb-1">¡Sube de Nivel en tu Cumple!</h2>
                <p className="font-slogan text-xs text-zinc-300">Registra tus datos y recibe una sorpresa especial en el Segundo Piso.</p>
              </div>

              {birthdaySuccess ? (
                <div className="bg-emerald-950/80 text-emerald-300 p-4 rounded-xl text-center text-sm font-slogan font-bold border border-emerald-700">
                  ¡Genial! Registramos tu cumpleaños. ¡Nos vemos en tu día especial!
                </div>
              ) : (
                <form onSubmit={handleBirthdaySubmit} className="space-y-3 font-slogan">
                  <div>
                    <label className="text-[10px] font-bold text-[#F6B512] uppercase tracking-wider">Nombre Completo</label>
                    <input required type="text" value={birthdayData.nombre} onChange={e => setBirthdayData({...birthdayData, nombre: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F6B512]" placeholder="Ej. Carlos Pérez" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#F6B512] uppercase tracking-wider">Teléfono / WhatsApp</label>
                    <input required type="tel" minLength={9} maxLength={11} pattern="[0-9]*" value={birthdayData.telefono} onChange={e => {
                      const val = e.target.value.replace(/\D/g, '');
                      setBirthdayData({...birthdayData, telefono: val});
                    }} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F6B512]" placeholder="Ej. 920851996" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#F6B512] uppercase tracking-wider">Fecha de Nacimiento</label>
                    <input required type="date" value={birthdayData.fechaNacimiento} onChange={e => setBirthdayData({...birthdayData, fechaNacimiento: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F6B512]" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#F6B512] uppercase tracking-wider">Distrito</label>
                    <input required type="text" value={birthdayData.distrito} onChange={e => setBirthdayData({...birthdayData, distrito: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F6B512]" placeholder="Ej. Lurín" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Correo (Opcional)</label>
                    <input type="email" value={birthdayData.correo} onChange={e => setBirthdayData({...birthdayData, correo: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#F6B512]" placeholder="correo@ejemplo.com" />
                  </div>
                  
                  <button disabled={isSubmittingBirthday} type="submit" className="w-full bg-[#E21B23] text-white py-3 rounded-xl font-title font-black italic uppercase text-base shadow-lg shadow-[#E21B23]/30 mt-2 disabled:opacity-70 flex justify-center items-center">
                    {isSubmittingBirthday ? <Loader2 size={18} className="animate-spin" /> : "Guardar mis datos"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#080808] border-2 border-[#E21B23] w-full max-w-sm rounded-2xl p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto text-white"
            >
              <button
                onClick={() => setShowReviewForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-red-500/10 border border-[#E21B23] rounded-full flex items-center justify-center mb-2">
                  <Star size={24} className="text-[#F6B512] fill-[#F6B512]" />
                </div>
                <h2 className="font-title font-black italic uppercase text-2xl text-[#E21B23] leading-none mb-1">Tu Opinión Cuenta</h2>
                <p className="font-slogan text-xs text-zinc-300">¡Califica la atención y el sabor del Segundo Piso!</p>
              </div>

              {reviewSuccess ? (
                <div className="bg-emerald-950/80 text-emerald-300 p-4 rounded-xl text-center text-sm font-slogan font-bold border border-emerald-700">
                  ¡Muchas gracias! Tu opinión nos hace mejorar día a día.
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4 font-slogan">
                  
                  <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 flex flex-col items-center">
                    <p className="text-xs font-bold text-[#F6B512] uppercase mb-1">Atención del Mozo</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasMozo: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasMozo >= star ? "text-[#F6B512] fill-[#F6B512]" : "text-zinc-700"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800 flex flex-col items-center">
                    <p className="text-xs font-bold text-[#F6B512] uppercase mb-1">Calidad de la Comida</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasComida: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasComida >= star ? "text-[#F6B512] fill-[#F6B512]" : "text-zinc-700"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Comentario (Opcional)</label>
                    <textarea 
                      rows={3} 
                      value={reviewData.comentario} 
                      onChange={e => setReviewData({...reviewData, comentario: e.target.value})} 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#E21B23] resize-none mt-1" 
                      placeholder="Cuéntanos tu experiencia..." 
                    />
                  </div>
                  
                  <button disabled={isSubmittingReview} type="submit" className="w-full bg-[#E21B23] text-white py-3 rounded-xl font-title font-black italic uppercase text-base shadow-lg shadow-[#E21B23]/30 mt-1 disabled:opacity-70 flex justify-center items-center">
                    {isSubmittingReview ? <Loader2 size={18} className="animate-spin" /> : "Enviar Reseña"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
