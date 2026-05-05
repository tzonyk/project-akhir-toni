import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const defaultReviews = [
  { name: "Agus Atmaja", date: "02/04/2026", role: "Pekerja Profesional", rating: 4, text: "Sangat cocok untuk meeting makan siang. Suasananya tenang dan kopinya juara." },
  { name: "Siti Rahmawati", date: "15/04/2026", role: "Acara Keluarga", rating: 5, text: "Bawa keluarga besar ke sini kemarin. Pelayanannya sabar banget menghadapi anak-anak. Makanan keluar cepat." },
  { name: "Eko Prasetyo", date: "20/04/2026", role: "Pecinta Kuliner", rating: 5, text: "Ayam bakarnya meresap sampai ke tulang. Sambalnya punya ciri khas sendiri. Wajib coba!" },
  { name: "Budi Santoso", date: "22/04/2026", role: "Bisnis / Meeting", rating: 4, text: "Fasilitas Wi-Fi kencang dan meja luas. Sangat mendukung untuk kerja sambil menikmati hidangan lezat." },
  { name: "Linda Wijaya", date: "25/04/2026", role: "Ibu Rumah Tangga", rating: 5, text: "Tempat favorit untuk arisan. Lokasinya strategis dan banyak spot foto estetik untuk diunggah ke sosmed." },
  { name: "Kevin Sanjaya", date: "28/04/2026", role: "Pecinta Kuliner", rating: 5, text: "Nasi gorengnya punya aroma smokey yang otentik. Porsinya juga sangat mengenyangkan. Top!" },
];

const StarRating = ({ count, max = 5 }) => (
  <span className="star-rating">
    {'★'.repeat(count)}{'☆'.repeat(max - count)}
  </span>
);

const Testimoni = () => {
  const [showModal, setShowModal] = useState(false);
  const [review, setReview] = useState({ name: '', role: 'Umum', rating: 0, text: '' });
  const [hoverStar, setHoverStar] = useState(0);
  const [allReviews, setAllReviews] = useState([]);

  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem('testimoniData') || 'null');
    if (savedReviews) {
      setAllReviews(savedReviews);
    } else {
      setAllReviews(defaultReviews);
      localStorage.setItem('testimoniData', JSON.stringify(defaultReviews));
    }
  }, []);

  const handlePost = () => {
    if (!review.name.trim()) {
      alert('Mohon isi nama Anda terlebih dahulu!');
      return;
    }
    if (review.rating === 0) {
      alert('Mohon pilih bintang rating!');
      return;
    }
    if (!review.text.trim()) {
      alert('Mohon tulis ulasan Anda!');
      return;
    }
    
    const newReview = { 
      name: review.name, 
      date: new Date().toLocaleDateString('id'), 
      role: review.role, 
      rating: review.rating, 
      text: review.text 
    };

    const updatedReviews = [newReview, ...allReviews];
    setAllReviews(updatedReviews);
    localStorage.setItem('testimoniData', JSON.stringify(updatedReviews));

    setReview({ name: '', role: 'Umum', rating: 0, text: '' });
    setShowModal(false);
  };

  return (
    <section id="testimoni" className="bg-dark-section" style={{ borderTop: '1px solid #222', padding: '80px 0' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h6 className="text-warning text-uppercase ls-3 fw-bold mb-2">Testimonials</h6>
          <h1 className="display-4 fw-bold text-white mb-3" style={{ fontFamily: 'Playfair Display' }}>Apa Kata Pelanggan Kami</h1>
          <p className="text-white-50 mx-auto" style={{ maxWidth: '600px' }}>Pengalaman nyata dari mereka yang sudah menikmati hidangan istimewa di Roestica.</p>
        </div>

        <div className="row g-4 mb-5 px-2 px-md-0">
          {allReviews.map((t, i) => (
            <div className="col-lg-4 col-md-6 col-12" key={i}>
              <motion.div 
                className="testi-card" 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '24px',
                  height: '100%'
                }}
              >
                <div className="d-flex align-items-center mb-3">
                  <div className="avatar-circle" style={{ background: '#D36D0A', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white', marginRight: '12px' }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h6 className="mb-0 text-white fw-bold">{t.name}</h6>
                    <div className="d-flex align-items-center gap-2">
                      <small className="text-warning" style={{ fontSize: '0.75rem' }}>{t.role}</small>
                      <span style={{ width: '3px', height: '3px', background: '#555', borderRadius: '50%' }}></span>
                      <small className="text-secondary" style={{ fontSize: '0.7rem' }}>{t.date}</small>
                    </div>
                  </div>
                </div>
                <StarRating count={t.rating} />
                <p className="small mt-3 text-white-50" style={{ fontStyle: 'italic', lineHeight: '1.6' }}>"{t.text}"</p>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="write-review-section text-center p-5 rounded-4" style={{ background: 'linear-gradient(45deg, #1a1a1a, #0a0a0a)', border: '1px solid #D36D0A44' }}>
          <h4 className="fw-bold text-white mb-2">Punya Pengalaman Berkesan?</h4>
          <p className="text-secondary mb-4">Bagikan cerita Anda saat berkunjung ke Roestica</p>
          
          <div className="d-flex justify-content-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map(i => (
              <span
                key={i}
                style={{
                  fontSize: '2.5rem',
                  cursor: 'pointer',
                  color: i <= (hoverStar || review.rating) ? '#FDE047' : '#333',
                  transition: '0.2s',
                  transform: i <= (hoverStar || review.rating) ? 'scale(1.1)' : 'scale(1)',
                }}
                onMouseEnter={() => setHoverStar(i)}
                onMouseLeave={() => setHoverStar(0)}
                onClick={() => {
                  setReview(prev => ({ ...prev, rating: i }));
                  setShowModal(true);
                }}
              >
                ★
              </span>
            ))}
          </div>
          <button 
            className="btn btn-outline-warning px-5 py-2 rounded-pill fw-bold" 
            onClick={() => setShowModal(true)}
          >
            Tulis Ulasan Sekarang
          </button>
        </div>

        {showModal && (
          <div className="review-modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <div className="review-box" style={{ background: '#111', border: '1px solid #D36D0A', borderRadius: '20px', padding: '40px', width: '100%', maxWidth: '500px', position: 'relative' }}>
              <button className="btn text-white position-absolute top-0 end-0 m-3" onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none' }}>
                <i className="bi bi-x-lg"></i>
              </button>
              
              <h3 className="text-white fw-bold mb-4 text-center" style={{ fontFamily: 'Playfair Display' }}>Tulis Ulasan</h3>

              {/* Name field */}
              <div className="mb-3">
                <label style={{ fontSize: '0.85rem', color: '#aaa', display: 'block', marginBottom: 6 }}>Nama Lengkap*</label>
                <input
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={review.name}
                  onChange={e => setReview({...review, name: e.target.value})}
                  maxLength={40}
                  style={{ background: '#1a1a1a', border: '1px solid #333', color: 'white', width: '100%', borderRadius: '10px', padding: '12px', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>

              {/* Profile Type Selection */}
              <div className="mb-3">
                <label style={{ fontSize: '0.85rem', color: '#aaa', display: 'block', marginBottom: 6 }}>Profil Kunjungan</label>
                <select
                  value={review.role}
                  onChange={e => setReview({...review, role: e.target.value})}
                  style={{ background: '#1a1a1a', border: '1px solid #333', color: 'white', width: '100%', borderRadius: '10px', padding: '12px', fontSize: '0.95rem', outline: 'none', cursor: 'pointer' }}
                >
                  <option value="Pekerja Profesional">Pekerja Profesional</option>
                  <option value="Ibu Rumah Tangga">Ibu Rumah Tangga</option>
                  <option value="Acara Keluarga">Acara Keluarga</option>
                  <option value="Pecinta Kuliner">Pecinta Kuliner</option>
                  <option value="Bisnis / Meeting">Bisnis / Meeting</option>
                  <option value="Umum">Lainnya / Umum</option>
                </select>
              </div>

              {/* Stars */}
              <div className="text-center mb-4 fs-1">
                {[1,2,3,4,5].map(i => (
                  <span key={i} style={{ cursor: 'pointer', color: i <= review.rating ? '#fde047' : '#333' }}
                    onClick={() => setReview({...review, rating: i})}>
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <div className="mb-4">
                <label style={{ fontSize: '0.85rem', color: '#aaa', display: 'block', marginBottom: 6 }}>Ulasan Anda*</label>
                <textarea 
                  className="w-100" 
                  rows="4" 
                  placeholder="Ceritakan pengalaman Anda..."
                  value={review.text} 
                  onChange={e => setReview({...review, text: e.target.value})} 
                  maxLength={200}
                  style={{ background: '#1a1a1a', border: '1px solid #333', color: 'white', borderRadius: '10px', padding: '12px', fontSize: '0.95rem', outline: 'none', resize: 'none' }}
                ></textarea>
                <div className="text-end small text-secondary">{review.text.length}/200</div>
              </div>

              <button 
                className="w-100 py-3 rounded-pill fw-bold" 
                style={{ background: '#D36D0A', border: 'none', color: 'white' }}
                onClick={handlePost}
              >
                Posting Ulasan
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimoni;
