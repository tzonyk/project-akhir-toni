import React from 'react';
import { motion } from 'framer-motion';
import ReservationForm from '../components/ReservationForm';
import serviceBg from '../assets/6307783980060708876.jpg';

const Reservasi = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <section style={{
            minHeight: '100vh',
            background: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${serviceBg}) center/cover fixed`,
            display: 'flex',
            alignItems: 'center',
            padding: '80px 0',
        }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8">
                        {/* Page Title */}
                        <motion.div className="text-center mb-4"
                            initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                            <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                                <span style={{ width: 12, height: 12, background: '#FDE047', display: 'inline-block' }}></span>
                                <span className="text-white text-uppercase small fw-bold" style={{ letterSpacing: '3px' }}>
                                    Online Booking
                                </span>
                            </div>
                            <h1 style={{ fontFamily: 'Playfair Display, serif', color: 'white', fontSize: '3rem', fontWeight: 700 }}>
                                Book Now
                            </h1>
                            <p className="text-white-50">
                                Reservasi sekarang untuk pengalaman bersantap terbaik bersama Roestica
                            </p>
                        </motion.div>

                        {/* Form Card */}
                        <motion.div
                            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                            <ReservationForm />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    </motion.div>
);

export default Reservasi;
