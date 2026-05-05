import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import img_nasgor from '../assets/nasgor.jpg';
import img_ayam from '../assets/ayambakar.jpg';
import img_ikan from '../assets/ikanbakar.jpg';
import img_sate from '../assets/satelilit.jpg';
import img_opor from '../assets/oporayam.jpg';
import img_udang from '../assets/udang.jpg';
import img_dawet from '../assets/6307783980060708882.jpg';
import img_jeruk from '../assets/6307783980060708868.jpg';
import img_teh from '../assets/6307783980060708866.jpg';
import img_campur from '../assets/6307783980060708867.jpg';
import img_kelapa from '../assets/6307783980060708883.jpg';
import img_latte from '../assets/6307783980060708871.jpg';
import menuBg from '../assets/6307783980060708877.jpg';

const foodMenu = [
  { title: "Ayam Bakar",  price: "30.000", img: img_ayam,   category: 'food', badge: 'Best Seller' },
  { title: "Ikan Bakar",  price: "25.000", img: img_ikan,   category: 'food', badge: 'Recommended' },
  { title: "Sate Lilit",  price: "28.000", img: img_sate,   category: 'food' },
  { title: "Opor Ayam",   price: "25.000", img: img_opor,   category: 'food' },
  { title: "Nasi Goreng", price: "20.000", img: img_nasgor, category: 'food', badge: 'Favorite' },
  { title: "Udang Bakar", price: "35.000", img: img_udang,  category: 'food' },
];

const drinkMenu = [
  { title: "Es Dawet",    price: "10.000", img: img_dawet,  category: 'drink', badge: 'Authentic' },
  { title: "Es Jeruk",    price: "8.000",  img: img_jeruk,  category: 'drink' },
  { title: "Es Teh",      price: "5.000",  img: img_teh,    category: 'drink' },
  { title: "Es Campur",   price: "12.000", img: img_campur, category: 'drink', badge: 'Fresh' },
  { title: "Kelapa Muda", price: "15.000", img: img_kelapa, category: 'drink' },
  { title: "Kopi Latte",  price: "18.000", img: img_latte,  category: 'drink' },
];

// ─── Modal ───────────────────────────────────────────────────────────────────
const MenuModal = ({ item, onClose }) => {
  if (!item) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2000, padding: '20px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff', borderRadius: '16px', overflow: 'hidden',
          width: '100%', maxWidth: '680px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
          display: 'flex', flexDirection: 'row', position: 'relative',
        }}
      >
        {/* Left — Image */}
        <div style={{ width: '45%', flexShrink: 0 }}>
          <img src={item.img} alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>

        {/* Right — Info */}
        <div style={{ flex: 1, padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <button onClick={onClose} style={{
            position: 'absolute', top: 14, right: 14,
            background: '#e74c3c', color: '#fff', border: 'none',
            width: 32, height: 32, borderRadius: '50%',
            fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>

          <div>
            <span style={{
              background: '#FDE047', color: '#000', fontSize: '0.72rem',
              fontWeight: 700, padding: '3px 12px', borderRadius: '20px',
              textTransform: 'uppercase', letterSpacing: '1px',
            }}>
              {item.category === 'drink' ? 'Minuman' : 'Makanan'}
            </span>

            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.8rem', fontWeight: 700, marginTop: '14px', marginBottom: '8px', color: '#111' }}>
              {item.title}
            </h2>

            <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#D36D0A', marginBottom: '16px' }}>
              Rp. {item.price}
            </p>

            <div style={{ height: 1, background: '#eee', marginBottom: '16px' }} />

            <p style={{ fontSize: '0.88rem', color: '#555', lineHeight: 1.6 }}>
              Disajikan dengan bumbu rempah pilihan khas Nusantara, diolah segar setiap hari
              untuk menghadirkan cita rasa terbaik yang memanjakan selera Anda.
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
              {['Halal', 'Fresh', 'Best Seller'].map(tag => (
                <span key={tag} style={{
                  border: '1px solid #ddd', borderRadius: '20px',
                  padding: '3px 12px', fontSize: '0.75rem', color: '#777',
                }}>{tag}</span>
              ))}
            </div>
          </div>

          <a href="/reservasi" style={{
            display: 'block', textAlign: 'center',
            background: '#2d5e17', color: '#fff', borderRadius: '50px',
            padding: '12px', fontWeight: 700, fontSize: '0.95rem',
            textDecoration: 'none', marginTop: '24px',
          }}>
            Reservasi Sekarang →
          </a>
        </div>
      </div>
    </div>
  );
};

// ─── Carousel (useRef navigation — fixes food/drink mixing) ──────────────────
const MenuCarousel = ({ items, onSelect }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [_, setInit] = useState(false);

  return (
    <div className="carousel-container-roestica" style={{ position: 'relative' }}>
      <div 
        ref={prevRef} 
        className="custom-prev"
        style={{
          position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
          color: '#FDE047', zIndex: 10, cursor: 'pointer',
          fontSize: '2rem', fontWeight: 900, userSelect: 'none',
          padding: '10px'
        }}
      >‹</div>

      <Swiper
        modules={[Navigation]}
        onInit={() => setInit(true)}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        spaceBetween={12}
        slidesPerView={2}
        breakpoints={{
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          992: { slidesPerView: 5 },
        }}
      >
        {items.map((item, idx) => (
          <SwiperSlide key={idx}>
            <motion.div
              className="menu-card-roestica"
              onClick={() => onSelect(item)}
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ position: 'relative' }}
            >
              <img src={item.img} alt={item.title} />
              {item.badge && (
                <div style={{
                  position: 'absolute', top: '10px', left: '10px',
                  background: 'var(--roestica-yellow)', color: 'black',
                  padding: '3px 10px', borderRadius: '4px',
                  fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase',
                  letterSpacing: '1px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                  zIndex: 2
                }}>
                  {item.badge}
                </div>
              )}
              <button className="btn-show">show</button>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div 
        ref={nextRef} 
        className="custom-next"
        style={{
          position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
          color: '#FDE047', zIndex: 10, cursor: 'pointer',
          fontSize: '2rem', fontWeight: 900, userSelect: 'none',
          padding: '10px'
        }}
      >›</div>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
const Menu = () => {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  const q = search.toLowerCase().trim();
  const filteredFood  = foodMenu.filter(i => i.title.toLowerCase().includes(q));
  const filteredDrink = drinkMenu.filter(i => i.title.toLowerCase().includes(q));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section style={{
        minHeight: '100vh',
        background: `linear-gradient(rgba(0,0,0,0.78), rgba(0,0,0,0.78)), url(${menuBg}) center/cover fixed`,
        padding: '80px 0 100px',
      }}>
        <div className="container-fluid px-4 px-lg-5">

          {/* Header */}
          <div className="text-center mb-4">
            <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
              <span style={{ width: 12, height: 12, background: '#fff', display: 'inline-block' }}></span>
              <span className="text-white text-uppercase small" style={{ letterSpacing: '4px', fontWeight: 600 }}>Menus</span>
            </div>
            <h1 className="display-title text-warning mb-3">Explore Our Menus</h1>
            <p className="text-white-50 mx-auto" style={{ maxWidth: 420, fontSize: '0.95rem' }}>
              Aneka sajian istimewa dengan perpaduan rasa yang memanjakan selera dan kualitas terbaik.
            </p>
          </div>

          {/* ── Search Bar ── */}
          <div className="d-flex justify-content-center mb-5">
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
              <i className="bi bi-search" style={{
                position: 'absolute', left: '18px', top: '50%',
                transform: 'translateY(-50%)', color: '#FDE047', fontSize: '1rem',
              }}></i>
              <input
                type="text"
                placeholder="Cari makanan atau minuman..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  width: '100%', borderRadius: '50px',
                  padding: '12px 20px 12px 46px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(253,224,71,0.4)',
                  color: 'white', fontSize: '0.95rem', outline: 'none',
                  backdropFilter: 'blur(6px)',
                  transition: 'border 0.2s',
                }}
                onFocus={e => e.target.style.border = '1px solid #FDE047'}
                onBlur={e => e.target.style.border = '1px solid rgba(253,224,71,0.4)'}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  style={{
                    position: 'absolute', right: '14px', top: '50%',
                    transform: 'translateY(-50%)', background: 'none',
                    border: 'none', color: '#aaa', cursor: 'pointer', fontSize: '1rem',
                  }}
                >✕</button>
              )}
            </div>
          </div>

          {/* ── FOOD ── */}
          <div style={{ background: 'rgba(0,0,0,0.35)', borderRadius: '12px', padding: '32px 24px', marginBottom: '40px' }}>
            <div className="text-center mb-4">
              <span style={{ display: 'inline-block', width: 40, height: 2, background: '#FDE047', verticalAlign: 'middle', marginRight: 12 }}></span>
              <h2 className="text-warning fw-bold ls-3 d-inline">F O O D</h2>
              <span style={{ display: 'inline-block', width: 40, height: 2, background: '#FDE047', verticalAlign: 'middle', marginLeft: 12 }}></span>
            </div>
            {filteredFood.length > 0
              ? <MenuCarousel items={filteredFood} onSelect={setSelected} />
              : <p className="text-center text-secondary py-3">Tidak ada makanan yang cocok dengan "<span className="text-warning">{search}</span>"</p>
            }
          </div>

          {/* ── BEVERAGES ── */}
          <div style={{ background: 'rgba(0,0,0,0.35)', borderRadius: '12px', padding: '32px 24px' }}>
            <div className="text-center mb-4">
              <span style={{ display: 'inline-block', width: 40, height: 2, background: '#FDE047', verticalAlign: 'middle', marginRight: 12 }}></span>
              <h2 className="text-warning fw-bold ls-3 d-inline">B E V E R A G E S</h2>
              <span style={{ display: 'inline-block', width: 40, height: 2, background: '#FDE047', verticalAlign: 'middle', marginLeft: 12 }}></span>
            </div>
            {filteredDrink.length > 0
              ? <MenuCarousel items={filteredDrink} onSelect={setSelected} />
              : <p className="text-center text-secondary py-3">Tidak ada minuman yang cocok dengan "<span className="text-warning">{search}</span>"</p>
            }
          </div>

        </div>
      </section>

      <MenuModal item={selected} onClose={() => setSelected(null)} />
    </motion.div>
  );
};

export default Menu;

