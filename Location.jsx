import React, { useState } from 'react';
import { motion } from 'framer-motion';

const locations = [
  {
    name: "Roestica Purbalingga",
    address: "Jl. Jenderal Soedirman No. 88, Purbalingga Lor, Kec. Purbalingga, Kabupaten Purbalingga, Jawa Tengah 53311",
    phone: "0813-8950-362",
    mapSrc: "https://maps.google.com/maps?q=Purbalingga,Jawa+Tengah&t=m&z=15&output=embed&iwloc=near",
  },
  {
    name: "Roestica Purwokerto",
    address: "Jl. Jenderal Sudirman No. 12, Purwokerto Timur, Kab. Banyumas, Jawa Tengah 53111",
    phone: "0813-9876-424",
    mapSrc: "https://maps.google.com/maps?q=Purwokerto,Banyumas,Jawa+Tengah&t=m&z=15&output=embed&iwloc=near",
  },
  {
    name: "Roestica Banjarnegara",
    address: "Jl. Pemuda No. 5, Banjarnegara, Jawa Tengah 53415",
    phone: "0813-8950-362",
    mapSrc: "https://maps.google.com/maps?q=Banjarnegara,Jawa+Tengah&t=m&z=15&output=embed&iwloc=near",
  },
  {
    name: "Roestica Cilacap",
    address: "Jl. MT. Haryono No. 20, Cilacap, Jawa Tengah 53221",
    phone: "0813-9876-424",
    mapSrc: "https://maps.google.com/maps?q=Cilacap,Jawa+Tengah&t=m&z=15&output=embed&iwloc=near",
  },
];

const Location = () => {
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopy = (address) => {
    navigator.clipboard.writeText(address);
    setCopyStatus(address);
    setTimeout(() => setCopyStatus(''), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className="bg-dark-section">
        <div className="container">
          <div className="text-center mb-5">
            <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
              <span style={{ width: 12, height: 12, background: '#FDE047', display: 'inline-block' }}></span>
              <span className="text-uppercase small fw-bold text-warning" style={{ letterSpacing: '3px' }}>Location</span>
            </div>
            <h1 className="display-4 fw-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Visit Our Restaurant
            </h1>
            <p className="text-secondary">Temukan cabang Roestica terdekat di kota Anda</p>
          </div>

          <div className="row justify-content-center g-4">
            {locations.map((loc, i) => (
              <div className="col-md-10" key={i}>
                <motion.div
                  className="location-card shadow"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  style={{ background: '#fff', borderRadius: '20px', padding: '30px', border: '1px solid #eee' }}
                >
                  {/* Info row */}
                  <div className="d-flex justify-content-between align-items-start flex-wrap mb-3 gap-3">
                    <div style={{ flex: 1, minWidth: '250px' }}>
                      <h2 className="fw-bold mb-2" style={{ fontSize: '1.5rem', color: '#D36D0A' }}>{loc.name}</h2>
                      <p className="mb-3 text-muted" style={{ lineHeight: '1.5' }}>{loc.address}</p>
                      
                      <div className="d-flex flex-wrap gap-3 mt-3">
                        <a
                          href={`https://wa.me/62${loc.phone.replace(/[^0-9]/g, '').slice(1)}`}
                          target="_blank" rel="noreferrer"
                          className="btn btn-outline-success btn-sm rounded-pill px-3"
                        >
                          <i className="bi bi-whatsapp me-2"></i>{loc.phone}
                        </a>
                        
                        <button 
                          className={`btn btn-sm rounded-pill px-3 ${copyStatus === loc.address ? 'btn-dark' : 'btn-outline-secondary'}`}
                          onClick={() => handleCopy(loc.address)}
                        >
                          <i className={`bi ${copyStatus === loc.address ? 'bi-check2' : 'bi-clipboard'} me-2`}></i>
                          {copyStatus === loc.address ? 'Copied!' : 'Copy Address'}
                        </button>
                      </div>
                    </div>
                    <span className="badge bg-success px-3 py-2 rounded-pill">Open Now</span>
                  </div>

                  {/* Google Maps Embed */}
                  <div style={{ borderRadius: '15px', overflow: 'hidden', height: '250px', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)' }}>
                    <iframe
                      title={loc.name}
                      src={loc.mapSrc}
                      width="100%"
                      height="250"
                      style={{ border: 0, display: 'block' }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Location;
