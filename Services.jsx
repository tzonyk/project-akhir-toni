import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import img1 from '../assets/6307783980060708870.jpg';
import img2 from '../assets/6307783980060708879.jpg';
import img3 from '../assets/6307783980060708878.jpg';
import img4 from '../assets/6307783980060708880.jpg';
import serviceBg from '../assets/6307783980060708876.jpg';

const services = [
  { title: "Corporate", desc: "Wujudkan acara kantor dan perusahaan yang berkesan dengan pelayanan profesional serta fasilitas terbaik dari kami.", img: img1 },
  { title: "Wedding Event", desc: "Hadirkan momen spesial yang tak terlupakan bersama Roestica dengan layanan unggul dan fasilitas lengkap.", img: img2 },
  { title: "Fine Dining", desc: "Nikmati pengalaman bersantap yang intim dan elegan di Roestica, lengkap dengan pelayanan terbaik.", img: img3 },
  { title: "Birthday Party", desc: "Ciptakan perayaan ulang tahun yang berkesan dan mewah bersama Roestica.", img: img4 },
];

const Services = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <section className="service-section" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url(${serviceBg})` }}>
      <div className="container">
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <div className="d-flex align-items-center gap-2 mb-2">
              <div style={{ width: '12px', height: '12px', backgroundColor: 'white' }}></div>
              <span className="ls-3 small fw-bold">SERVICES</span>
            </div>
            <h1 className="display-3 fw-bold text-warning" style={{ fontFamily: 'Playfair Display' }}>Our Services</h1>
          </div>
          <div className="col-md-6">
            <p className="lead mb-0">Menghadirkan momen bersantap yang berkesan dengan fasilitas yang menunjang kenyamanan.</p>
          </div>
        </div>

        {services.map((service, index) => (
          <motion.div
            className="row service-card g-0 shadow-lg"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`col-md-6 ${index % 2 !== 0 ? 'order-md-2' : ''}`}>
              <img src={service.img} alt={service.title} className="service-img" />
            </div>
            <div className={`col-md-6 d-flex align-items-center ${index % 2 !== 0 ? 'order-md-1' : ''}`}>
              <div className="service-content">
                <h2>{service.title}</h2>
                <p>{service.desc}</p>
                <Link to="/reservasi" className="btn-book" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <i className="bi bi-megaphone-fill"></i> Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  </motion.div>
);

export default Services;
