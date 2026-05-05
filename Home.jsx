import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImg from '../assets/herosection.jpg';
import aboutImg1 from '../assets/6307783980060708875.jpg';
import aboutImg2 from '../assets/6307783980060708874.jpg';
import aboutBg from '../assets/about.jpg';
import serviceBg from '../assets/6307783980060708876.jpg';
import img_starter from '../assets/6307783980060708873.jpg';
import img_main from '../assets/6307783980060708863.jpg';
import img_dessert from '../assets/6307783980060708872.jpg';
import img_drinks from '../assets/6307783980060708871.jpg';
import ReservationForm from '../components/ReservationForm';

const categories = [
    { title: "Starter", desc: "Sentuhan awal yang menghadirkan kelezatan di setiap gigitan.", img: img_starter },
    { title: "Main Course", desc: "Sajian utama dengan cita rasa kaya yang siap memuaskan selera.", img: img_main },
    { title: "Dessert", desc: "Hidangan penutup yang manis dan berkesan di setiap suapan.", img: img_dessert },
    { title: "Drinks", desc: "Pilihan minuman istimewa untuk melengkapi santapan Anda.", img: img_drinks },
];

const Home = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

        {/* Hero Section */}
        <section className="hero-section" style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImg})`,
            backgroundSize: 'cover', 
            backgroundPosition: 'center',
            height: '95vh'
        }}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 text-start">
                        <motion.h1 
                            className="hero-title-custom"
                            initial={{ y: 50, opacity: 0 }} 
                            animate={{ y: 0, opacity: 1 }} 
                            transition={{ delay: 0.2 }}
                            style={{
                                fontFamily: 'Playfair Display, serif',
                                fontSize: '5rem',
                                fontWeight: 700,
                                marginBottom: '1rem',
                                maxWidth: '700px'
                            }}
                        >
                            Taste, Tradition & Quality!
                        </motion.h1>
                        <motion.p 
                            className="hero-desc-custom"
                            initial={{ y: 50, opacity: 0 }} 
                            animate={{ y: 0, opacity: 1 }} 
                            transition={{ delay: 0.4 }}
                            style={{
                                fontSize: '1.2rem',
                                maxWidth: '500px',
                                marginBottom: '2.5rem',
                                color: '#eee'
                            }}
                        >
                            Roestica menghadirkan cita rasa khas Nusantara yang autentik,
                            dengan pelayanan istimewa yang mengutamakan kepuasan Anda,
                            serta fasilitas lengkap untuk berbagai acara spesial.
                        </motion.p>
                        <div className="d-flex align-items-center gap-3">
                            <Link to="/reservasi" className="btn-hero-yellow">Book a Table ›</Link>
                            <Link to="/menu" className="btn-hero-outline">The Menus ›</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* ... (About Section remains same) ... */}
        <section className="about-section" id="about" style={{ backgroundImage: `url(${aboutBg})` }}>
            <div className="container">
                <div className="about-grid">
                    <motion.div className="about-card-yellow"
                        initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
                        <h6 className="text-uppercase small fw-bold">ABOUT</h6>
                        <h2>About Us</h2>
                        <p>Roestica menghadirkan beragam hidangan Nusantara dengan cita rasa khas yang diolah dari bahan bahan pilihan berkualitas.</p>
                        <p className="mt-4">Dengan dukungan fasilitas yang memadai, Roestica menjadi tempat yang tepat untuk berbagai kebutuhan spesial Anda.</p>
                    </motion.div>
                    <div className="img-wrapper img-left">
                        <img src={aboutImg1} alt="Menu Nusantara" />
                    </div>
                    <div className="img-wrapper img-right">
                        <img src={aboutImg2} alt="Interior Roestica" />
                    </div>
                </div>
            </div>
        </section>

        {/* Serve Section — 2x2 grid + Reservation Form */}
        <section style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${serviceBg})`,
            backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
            padding: '80px 0', color: 'white',
        }}>
            <div className="container">
                {/* Header */}
                <div className="text-center mb-5">
                    <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                        <span style={{ width: 12, height: 12, background: '#FDE047', display: 'inline-block' }}></span>
                        <span className="text-uppercase small fw-bold" style={{ letterSpacing: '3px' }}>Serve</span>
                    </div>
                    <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '3rem', fontWeight: 700 }} className="display-4">
                        Fresh & Savory
                    </h2>
                    <p className="mx-auto text-white-75 px-3" style={{ maxWidth: 580, fontSize: '0.95rem' }}>
                        Hidangan kami dibuat dari bahan segar pilihan dengan kualitas terbaik,
                        serta dilengkapi fasilitas yang menunjang kenyamanan.
                    </p>
                </div>

                <div className="row align-items-start g-5">
                    {/* Left: Responsive Menu Grid */}
                    <div className="col-lg-7">
                        <div className="row g-4 px-2 px-md-0">
                            {categories.map((cat, i) => (
                                <div key={i} className="col-sm-6 col-12 mb-4">
                                    <motion.div style={{ position: 'relative', height: '220px' }}
                                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                                        <img src={cat.img} alt={cat.title} style={{
                                            width: '100%', height: '100%', objectFit: 'cover',
                                            filter: 'brightness(0.85)', borderRadius: '8px'
                                        }} />
                                        <div style={{
                                            position: 'absolute', bottom: '-15px', left: '15px', right: '15px',
                                            background: '#FDE047', padding: '12px',
                                            boxShadow: '0 8px 20px rgba(0,0,0,0.2)', textAlign: 'center',
                                            borderRadius: '2px'
                                        }}>
                                            <h5 style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, margin: 0, fontSize: '1rem', color: '#000' }}>
                                                {cat.title}
                                            </h5>
                                            <p style={{ fontSize: '0.72rem', margin: 0, color: '#333', lineHeight: 1.3, marginTop: '4px' }}>
                                                {cat.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>


                    {/* Right: Reservation Form */}
                    <div className="col-lg-5">
                        <ReservationForm />
                    </div>
                </div>
            </div>
        </section>

    </motion.div>
);

export default Home;
