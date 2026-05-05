import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ROESTICA_LOCATIONS = [
  'Roestica Purbalingga',
  'Roestica Purwokerto',
  'Roestica Banjarnegara',
  'Roestica Cilacap'
];

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const h = i.toString().padStart(2, '0');
  return `${h}:00`;
});

const ReservationForm = () => {
  const [form, setForm] = useState({ nama: '', hp: '', jumlah: '', tanggal: '', jam: '', restoran: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [data, setData] = useState([]);
  const [hpWarning, setHpWarning] = useState(false);

  const getData = () => {
    // No longer using fetch, data is managed via localStorage
    const savedData = JSON.parse(localStorage.getItem('reservasiData') || '[]');
    setData(savedData);
  };

  useEffect(() => {
    getData();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.nama.trim()) e.nama = 'This field is required';
    if (!form.hp.trim()) e.hp = 'This field is required';
    if (!form.jumlah) e.jumlah = 'This field is required';
    if (!form.tanggal) e.tanggal = 'This field is required';
    if (!form.jam) e.jam = 'This field is required';
    if (!form.restoran) e.restoran = 'This field is required';
    return e;
  };

  const handleChange = (field, value) => {
    // Logic: ngisi nomor hp gabisa pake huruf
    if (field === 'hp') {
      // Cek apakah ada karakter non-angka
      if (/[^0-9]/.test(value)) {
        setHpWarning(true);
        setTimeout(() => setHpWarning(false), 2000); // Hilang setelah 2 detik
      } else {
        setHpWarning(false);
      }
      
      const numericValue = value.replace(/[^0-9]/g, '');
      setForm(prev => ({
        ...prev,
        [field]: numericValue,
      }));
    } else {
      setForm(prev => ({
        ...prev,
        [field]: value,
      }));
    }
    
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }

    try {
      const response = await fetch('http://localhost:5000/api/reservasi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: form.nama,
          no_hp: form.hp,
          jumlah_orang: form.jumlah,
          tanggal: form.tanggal,
          jam: form.jam,
          lokasi_restoran: form.restoran
        })
      });

      if (!response.ok) {
        throw new Error('Terjadi kesalahan saat menyimpan reservasi');
      }

      // Optional: still open WhatsApp
      const waNumber = "6282138823610";
      const message = `Halo Roestica, saya ingin reservasi.\nNama: ${form.nama}\nJumlah Orang: ${form.jumlah}\nTanggal: ${form.tanggal}\nJam: ${form.jam}\nLokasi: ${form.restoran}`;

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank');

      setStatus('success');
      setForm({ nama: '', hp: '', jumlah: '', tanggal: '', jam: '', restoran: '' });
      getData();
    } catch (err) {
      console.error(err);
      alert('Gagal melakukan reservasi. Pastikan backend berjalan.');
    }
  };

  const ErrorMsg = ({ field }) => errors[field]
    ? <div className="invalid-feedback d-block" style={{ fontSize: '0.78rem', marginTop: '3px' }}>{errors[field]}</div>
    : null;

  return (
    <div style={{ 
      background: 'var(--roestica-yellow)', 
      borderRadius: '12px', 
      padding: '40px 32px', 
      color: 'black', 
      position: 'relative',
      boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
      border: '1px solid rgba(0,0,0,0.05)'
    }}>
      
      <div className="text-center mb-4">
        <span style={{ 
          fontSize: '0.7rem', 
          textTransform: 'uppercase', 
          fontWeight: 800, 
          letterSpacing: '2px',
          color: 'rgba(0,0,0,0.5)',
          display: 'block',
          marginBottom: '5px'
        }}>
          Book Your Table
        </span>
        <h2 style={{ 
          fontFamily: 'Playfair Display, serif', 
          fontSize: '2.5rem', 
          fontWeight: 800,
          lineHeight: '1.2'
        }}>
          Reservation
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate>

        <div className="mb-3">
          <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>NAMA LENGKAP</label>
          <input
            type="text"
            placeholder="Masukkan nama Anda.."
            className={`form-control border-0 shadow-sm ${errors.nama ? 'is-invalid' : ''}`}
            style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem' }}
            value={form.nama}
            onChange={e => handleChange('nama', e.target.value)}
          />
          <ErrorMsg field="nama" />
        </div>

        <div className="mb-3" style={{ position: 'relative' }}>
          <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>NOMOR HP / WHATSAPP</label>
          <input
            type="text"
            placeholder="Contoh: 08123456789"
            className={`form-control border-0 shadow-sm ${errors.hp ? 'is-invalid' : ''}`}
            style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem' }}
            value={form.hp}
            onChange={e => handleChange('hp', e.target.value)}
          />
          {hpWarning && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ 
                position: 'absolute', 
                right: '15px', 
                top: '35px', 
                background: '#ff4d4d', 
                color: 'white', 
                fontSize: '0.65rem', 
                padding: '2px 8px', 
                borderRadius: '4px',
                fontWeight: 'bold',
                zIndex: 5,
                boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
              }}
            >
              Wajib masukan angka
            </motion.div>
          )}
          <ErrorMsg field="hp" />
        </div>

        <div className="mb-3">
          <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>JUMLAH ORANG</label>
          <input
            type="number"
            placeholder="0"
            className={`form-control border-0 shadow-sm ${errors.jumlah ? 'is-invalid' : ''}`}
            style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem' }}
            value={form.jumlah}
            onChange={e => handleChange('jumlah', e.target.value)}
          />
          <ErrorMsg field="jumlah" />
        </div>

        <div className="row g-3 mb-3">
          <div className="col-6">
            <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>TANGGAL</label>
            <input
              type="date"
              className={`form-control border-0 shadow-sm ${errors.tanggal ? 'is-invalid' : ''}`}
              style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem' }}
              value={form.tanggal}
              onChange={e => handleChange('tanggal', e.target.value)}
            />
            <ErrorMsg field="tanggal" />
          </div>
          <div className="col-6">
            <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>JAM</label>
            <select
              className={`form-select border-0 shadow-sm ${errors.jam ? 'is-invalid' : ''}`}
              style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem', cursor: 'pointer' }}
              value={form.jam}
              onChange={e => handleChange('jam', e.target.value)}
            >
              <option value="">Pilih Jam..</option>
              {TIME_OPTIONS.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ErrorMsg field="jam" />
          </div>
        </div>

        <div className="mb-4">
          <label className="fw-bold small mb-1" style={{ opacity: 0.7 }}>PILIH CABANG RESTORAN</label>
          <select
            className={`form-select border-0 shadow-sm ${errors.restoran ? 'is-invalid' : ''}`}
            style={{ padding: '12px 20px', borderRadius: '10px', fontSize: '0.9rem', cursor: 'pointer' }}
            value={form.restoran}
            onChange={e => handleChange('restoran', e.target.value)}
          >
            <option value="">Pilih Lokasi..</option>
            {ROESTICA_LOCATIONS.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <ErrorMsg field="restoran" />
        </div>

        <button
          type="submit"
          className="btn btn-dark w-100 rounded-pill fw-bold py-3 mt-2 shadow"
          style={{ letterSpacing: '1px' }}
        >
          KONFIRMASI RESERVASI
        </button>
      </form>

      {status && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(253, 224, 71, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '30px',
            textAlign: 'center',
            zIndex: 10
          }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
            style={{ 
              width: '90px', 
              height: '90px', 
              background: '#fff', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: '24px',
              boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
            }}
          >
            <i className="bi bi-check-lg text-success" style={{ fontSize: '3.5rem' }}></i>
          </motion.div>

          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '2.5rem', marginBottom: '10px' }}
          >
            Berhasil!
          </motion.h2>

          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '50px' }}
            transition={{ delay: 0.5 }}
            style={{ height: '3px', background: '#000', margin: '10px auto 25px', borderRadius: '2px' }}
          ></motion.div>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ fontSize: '1rem', color: '#333', lineHeight: '1.6', marginBottom: '35px', maxWidth: '280px' }}
          >
            Reservasi Anda telah kami terima. <br/>
            <span style={{ fontWeight: 800, color: '#000' }}>Mohon tunggu persetujuan admin.</span> <br/>
            Cek WhatsApp untuk konfirmasi.
          </motion.p>

          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="btn btn-dark rounded-pill px-5 py-3 fw-bold shadow"
            style={{ letterSpacing: '2px', fontSize: '0.8rem' }}
            onClick={() => setStatus(null)}
          >
            KEMBALI
          </motion.button>
        </motion.div>
      )}

    </div>
  );
};

export default ReservationForm;