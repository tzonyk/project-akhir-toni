import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const foodMenu = [
  { id: 1, nama: "Ayam Bakar",  harga: 30000, kategori: "Food", badge: "Best Seller", stok: "Tersedia" },
  { id: 2, nama: "Ikan Bakar",  harga: 25000, kategori: "Food", badge: "Recommended", stok: "Tersedia" },
  { id: 3, nama: "Sate Lilit",  harga: 28000, kategori: "Food", badge: "", stok: "Tersedia" },
  { id: 4, nama: "Opor Ayam",   harga: 25000, kategori: "Food", badge: "", stok: "Tersedia" },
  { id: 5, nama: "Nasi Goreng", harga: 20000, kategori: "Food", badge: "Favorite", stok: "Tersedia" },
  { id: 6, nama: "Udang Bakar", harga: 35000, kategori: "Food", badge: "", stok: "Tersedia" },
];

const drinkMenu = [
  { id: 7,  nama: "Es Dawet",    harga: 10000, kategori: "Beverage", badge: "Authentic", stok: "Tersedia" },
  { id: 8,  nama: "Es Jeruk",    harga: 8000,  kategori: "Beverage", badge: "", stok: "Tersedia" },
  { id: 9,  nama: "Es Teh",      harga: 5000,  kategori: "Beverage", badge: "", stok: "Tersedia" },
  { id: 10, nama: "Es Campur",   harga: 12000, kategori: "Beverage", badge: "Fresh", stok: "Tersedia" },
  { id: 11, nama: "Kelapa Muda", harga: 15000, kategori: "Beverage", badge: "", stok: "Tersedia" },
  { id: 12, nama: "Kopi Latte",  harga: 18000, kategori: "Beverage", badge: "", stok: "Tersedia" },
];

const allMenu = [...foodMenu, ...drinkMenu];

const TIME_OPTIONS = Array.from({ length: 24 }, (_, i) => {
  const h = i.toString().padStart(2, '0');
  return `${h}:00`;
});

const defaultLokasiData = [
  { id: 1, nama: "Roestica Purbalingga",   alamat: "Jl. Jenderal Soedirman No. 88, Purbalingga Lor, Kec. Purbalingga, Kabupaten Purbalingga, Jawa Tengah 53311", telp: "0813-8950-362", status: "Buka" },
  { id: 2, nama: "Roestica Purwokerto",    alamat: "Jl. Jenderal Sudirman No. 12, Purwokerto Timur, Kab. Banyumas, Jawa Tengah 53111",                          telp: "0813-9876-424", status: "Buka" },
  { id: 3, nama: "Roestica Banjarnegara",  alamat: "Jl. Pemuda No. 5, Banjarnegara, Jawa Tengah 53415",                                                         telp: "0813-8950-362", status: "Buka" },
  { id: 4, nama: "Roestica Cilacap",       alamat: "Jl. MT. Haryono No. 20, Cilacap, Jawa Tengah 53221",                                                        telp: "0813-9876-424", status: "Buka" },
];

const defaultReservasiData = [
  { id: "RES-001", nama: "Budi Santoso",  cabang: "Purbalingga",  tanggal: "04 Mei 2026", jam: "19:00", tamu: 4,  status: "Confirmed" },
  { id: "RES-002", nama: "Siti Rahayu",   cabang: "Purwokerto",   tanggal: "04 Mei 2026", jam: "19:30", tamu: 2,  status: "Pending"   },
  { id: "RES-003", nama: "Ahmad Fauzi",   cabang: "Purbalingga",  tanggal: "04 Mei 2026", jam: "20:00", tamu: 6,  status: "Confirmed" },
  { id: "RES-004", nama: "Dewi Lestari",  cabang: "Cilacap",      tanggal: "05 Mei 2026", jam: "18:30", tamu: 3,  status: "Cancelled" },
  { id: "RES-005", nama: "Reza Maulana",  cabang: "Banjarnegara", tanggal: "05 Mei 2026", jam: "21:00", tamu: 10, status: "Pending"   },
];

const defaultLayananData = [
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 15h18"/><path d="M3 19h18"/><path d="m15 11-3-3-3 3"/><path d="M12 8v8"/></svg>, 
    nama: "Starter",     
    desc: "Sentuhan awal yang menghadirkan kelezatan di setiap gigitan.",           
    status: "Aktif" 
  },
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/><path d="M7 21c.5-2 1.5-3.5 3-4.5s3.5-1 5 0 2.5 2.5 3 4.5"/><path d="M12 11V7"/><path d="M11 8h2"/></svg>, 
    nama: "Main Course", 
    desc: "Sajian utama dengan cita rasa kaya yang siap memuaskan selera.",         
    status: "Aktif" 
  },
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0-4.4-3.6-8-8-8s-8 3.6-8 8"/><path d="M2 10h20"/><path d="m16 14-4 4-4-4"/><path d="M12 10v8"/></svg>, 
    nama: "Dessert",     
    desc: "Hidangan penutup yang manis dan berkesan di setiap suapan.",             
    status: "Aktif" 
  },
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a4 4 0 0 0-4 4v11a4 4 0 0 0 4 4h3"/><path d="M13 12h8"/><path d="M13 8h8"/><path d="M13 16h8"/></svg>, 
    nama: "Drinks",      
    desc: "Pilihan minuman istimewa untuk melengkapi santapan Anda.",               
    status: "Aktif" 
  },
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M12 12h.01"/><path d="M16 12h.01"/><path d="M8 12h.01"/><path d="M12 2v4"/><path d="m15 3-3 3-3-3"/></svg>, 
    nama: "Catering",    
    desc: "Layanan catering untuk berbagai acara dari 50 hingga 1000 tamu.",        
    status: "Aktif" 
  },
  { 
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, 
    nama: "Event",       
    desc: "Paket acara pernikahan dan ulang tahun dengan fasilitas lengkap.",       
    status: "Aktif" 
  },
];

const defaultTestimoniData = [
  { id: 1, nama: "Farah Nadhira",   rating: 5, pesan: "Makanannya luar biasa! Cita rasa Nusantara yang autentik.",          tanggal: "02 Mei 2026", status: "Published" },
  { id: 2, nama: "Hendra Kusuma",   rating: 4, pesan: "Pelayanan ramah, suasana nyaman. Pasti akan datang lagi.",           tanggal: "01 Mei 2026", status: "Published" },
  { id: 3, nama: "Maya Anggraini",  rating: 5, pesan: "Tempat yang sempurna untuk acara keluarga!",                         tanggal: "03 Mei 2026", status: "Pending"   },
  { id: 4, nama: "Riko Saputra",    rating: 4, pesan: "Ayam bakarnya juara, sambalnya nendang banget.",                     tanggal: "30 Apr 2026", status: "Published" },
  { id: 5, nama: "Lina Hartati",    rating: 5, pesan: "Es Dawetnya beda dari yang lain, autentik dan segar!",               tanggal: "29 Apr 2026", status: "Pending"   },
];

// ── SIDEBAR ────────────────────────────────────────────────────────────────

const sidebarItems = [
  { id: "dashboard",  label: "Dashboard",  svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> },
  { id: "reservasi",  label: "Reservasi",  svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  { id: "menu",       label: "Menu",       svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2h1a2 2 0 0 1 2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 1 2-2h1"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="12" y2="15"/></svg> },
  { id: "lokasi",     label: "Lokasi",     svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> },
  { id: "layanan",    label: "Layanan",    svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> },
  { id: "testimoni",  label: "Testimoni",  svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
];

// ── HELPERS ────────────────────────────────────────────────────────────────

const rp = (n) => "Rp " + n.toLocaleString("id-ID");

const formatJam = (jamStr) => {
  if (!jamStr) return "-";
  // Mengambil HH:mm dari HH:mm:ss atau HH:mm
  return jamStr.substring(0, 5);
};

const StatusBadge = ({ status }) => {
  const map = {
    Confirmed:      { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    Pending:        { bg: "#fff8e1", color: "#f57f17", border: "#ffecb3" },
    Cancelled:      { bg: "#ffebee", color: "#c62828", border: "#ffcdd2" },
    Published:      { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    Tersedia:       { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    Habis:          { bg: "#ffebee", color: "#c62828", border: "#ffcdd2" },
    Aktif:          { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    Nonaktif:       { bg: "#f5f5f5", color: "#616161", border: "#e0e0e0" },
    Buka:           { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    Tutup:          { bg: "#ffebee", color: "#c62828", border: "#ffcdd2" },
    "Disetujui":    { bg: "#e8f5e9", color: "#2e7d32", border: "#c8e6c9" },
    "Tidak Disetujui": { bg: "#ffebee", color: "#c62828", border: "#ffcdd2" },
  };
  const s = map[status] || { bg: "#f5f5f5", color: "#757575", border: "#e0e0e0" };
  return (
    <span style={{ 
      background: s.bg, 
      color: s.color, 
      border: `1px solid ${s.border}`,
      padding: "4px 12px", 
      borderRadius: "20px", 
      fontSize: "11px", 
      fontWeight: 600, 
      letterSpacing: "0.2px", 
      whiteSpace: "nowrap", 
      fontFamily: "'Poppins', sans-serif",
      display: "inline-flex",
      alignItems: "center"
    }}>
      {status}
    </span>
  );
};

// ── SHARED STYLES ──────────────────────────────────────────────────────────

const h1Style    = { margin: "0 0 8px", fontSize: 28, fontWeight: 800, color: "#1a1208", fontFamily: "'Poppins', sans-serif", letterSpacing: "-0.5px" };
const subStyle   = { margin: "0 0 32px", fontSize: 15, color: "#9a8a6a", fontFamily: "'Poppins', sans-serif", fontWeight: 400 };
const h3Style    = { margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "#2a2214", fontFamily: "'Poppins', sans-serif" };
const tdStyle    = { padding: "16px 20px", color: "#4a3e2e", verticalAlign: "middle", fontSize: 13, fontFamily: "'Poppins', sans-serif" };
const thStyle    = { padding: "14px 20px", textAlign: "left", color: "#9a8a6a", fontWeight: 600, fontSize: 11, letterSpacing: 1.2, background: "#faf8f4", textTransform: "uppercase", fontFamily: "'Poppins', sans-serif", borderBottom: "1px solid #eee" };
const primaryBtn = { background: "linear-gradient(135deg, #b8892a 0%, #9a7322 100%)", color: "#fff", border: "none", borderRadius: 10, padding: "12px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif", whiteSpace: "nowrap", transition: "all 0.3s ease", boxShadow: "0 4px 15px rgba(184, 137, 42, 0.25)" };
const actionBtn  = (color, disabled) => ({ background: disabled ? "#f5f5f5" : color + "10", color: disabled ? "#ccc" : color, border: `1px solid ${disabled ? "#eaeaea" : color + "20"}`, borderRadius: 8, padding: "8px 16px", fontSize: 12, cursor: disabled ? "not-allowed" : "pointer", fontWeight: 600, fontFamily: "'Poppins', sans-serif", transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)" });
const card       = { background: "#fff", borderRadius: 20, border: "1px solid rgba(232,224,208,0.5)", boxShadow: "0 8px 30px rgba(0,0,0,0.02)" };

const pageTransition = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -15 },
  transition: { duration: 0.3 }
};

// ── PAGES ──────────────────────────────────────────────────────────────────

function DashboardPage({ reservasiData, setActive }) {
  const stats = [
    { 
      label: "Reservasi Baru", 
      value: reservasiData.filter(r => r.status === "Pending").length, 
      color: "#b8892a",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>
    },
    { 
      label: "Total Menu", 
      value: allMenu.length, 
      color: "#2e7d32",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2h1a2 2 0 0 1 2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 1 2-2h1"/><path d="M9 7h6"/><path d="M9 11h6"/><path d="M9 15h3"/></svg>
    },
    { 
      label: "Cabang", 
      value: defaultLokasiData.length, 
      color: "#1565c0",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    },
    { 
      label: "Testimoni Pending", 
      value: defaultTestimoniData.filter(t => t.status === "Pending").length, 
      color: "#c62828",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    },
  ];
  return (
    <div>
      <h1 style={h1Style}>Dashboard</h1>
      <p style={subStyle}>Selamat datang kembali — ringkasan Roestica hari ini.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 32 }}>
        {stats.map(s => (
          <motion.div 
            key={s.label} 
            whileHover={{ y: -5, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
            style={{ ...card, padding: "24px", position: "relative", overflow: "hidden" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: "#9a8a6a", letterSpacing: 1.5, fontFamily: "'Poppins', sans-serif", fontWeight: 700, textTransform: "uppercase" }}>{s.label}</div>
              <div style={{ 
                color: s.color, 
                background: s.color + "12", 
                width: "42px", 
                height: "42px", 
                borderRadius: "12px", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                flexShrink: 0
              }}>{s.icon}</div>
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: "#1a1208", fontFamily: "'Poppins', sans-serif", lineHeight: 1 }}>{s.value}</div>
            <div style={{ position: "absolute", bottom: -10, right: -10, opacity: 0.03, transform: "scale(2.5)", color: s.color }}>{s.icon}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 24 }}>
        {/* Reservasi terbaru */}
        <div style={{ ...card, padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ ...h3Style, margin: 0 }}>Reservasi Terbaru</h3>
            <button 
              onClick={() => setActive("reservasi")}
              style={{ ...actionBtn("#b8892a"), padding: "6px 12px" }}
            >
              Lihat Semua
            </button>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr>{["Nama","Cabang","Jam","Tamu","Status"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
              <tbody>
                {reservasiData.slice(0, 5).map(r => (
                  <tr key={r.id} style={{ borderBottom: "1px solid #f8f5f0" }}>
                    <td style={{ ...tdStyle, fontWeight: 600, color: "#1a1208" }}>{r.nama}</td>
                    <td style={tdStyle}>{r.cabang}</td>
                    <td style={tdStyle}>{r.jam}</td>
                    <td style={tdStyle}><span style={{ fontWeight: 600 }}>{r.tamu}</span> <span style={{ fontSize: 11, opacity: 0.7 }}>org</span></td>
                    <td style={tdStyle}><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Menu populer */}
        <div style={{ ...card, padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h3 style={{ ...h3Style, margin: 0 }}>Menu Unggulan</h3>
            <span style={{ fontSize: 12, color: "#9a8a6a", fontWeight: 500 }}>Performa Bulan Ini</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {allMenu.filter(m => m.badge).map((m, i) => (
              <motion.div 
                key={m.id} 
                whileHover={{ x: 5 }}
                style={{ display: "flex", alignItems: "center", gap: 16, paddingBottom: 16, borderBottom: i === allMenu.filter(m => m.badge).length - 1 ? "none" : "1px solid #f8f5f0" }}
              >
                <div style={{ width: 32, height: 32, borderRadius: "10px", background: i === 0 ? "#b8892a" : "#f5f0e5", color: i === 0 ? "#fff" : "#b8892a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0, fontFamily: "'Poppins', sans-serif" }}>{i+1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1208", fontFamily: "'Poppins', sans-serif", marginBottom: 2 }}>{m.nama}</div>
                  <div style={{ fontSize: 11, color: "#b8892a", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{m.badge}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 14, color: "#1a1208", fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>{rp(m.harga)}</div>
                  <div style={{ fontSize: 10, color: "#2e7d32", fontWeight: 600 }}>{m.stok}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionDropdown({ r, handleStatusChange, handleHapus }) {
  const [isOpen, setIsOpen] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [isOpen]);

  return (
    <div style={{ position: "relative" }} onClick={e => e.stopPropagation()}>
      <motion.button
        whileHover={{ scale: 1.02, background: "#fcfaf7" }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: "8px 16px",
          borderRadius: "12px",
          border: "1px solid #e8e0d0",
          background: "#fff",
          fontFamily: "'Poppins', sans-serif",
          fontSize: "12px",
          cursor: "pointer",
          outline: "none",
          color: "#1a1208",
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: 8,
          boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          transition: "all 0.2s"
        }}
      >
        Kelola
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 5, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            style={{
              position: "absolute",
              right: 0,
              top: "100%",
              width: "160px",
              background: "#fff",
              borderRadius: "14px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1), 0 0 1px rgba(0,0,0,0.1)",
              padding: "8px",
              zIndex: 50,
              border: "1px solid rgba(0,0,0,0.05)"
            }}
          >
            <button
              disabled={r.status === "Disetujui" || r.status === "Confirmed"}
              onClick={() => {
                handleStatusChange(r.id, "Disetujui");
                setIsOpen(false);
              }}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: "12px",
                fontWeight: 500,
                color: r.status === "Disetujui" || r.status === "Confirmed" ? "#ccc" : "#2e7d32",
                cursor: r.status === "Disetujui" || r.status === "Confirmed" ? "not-allowed" : "pointer",
                textAlign: "left",
                transition: "background 0.2s"
              }}
              onMouseEnter={e => !e.currentTarget.disabled && (e.currentTarget.style.background = "#f0f9f0")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Setujui
            </button>

            <button
              disabled={r.status === "Tidak Disetujui" || r.status === "Cancelled"}
              onClick={() => {
                handleStatusChange(r.id, "Tidak Disetujui");
                setIsOpen(false);
              }}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: "12px",
                fontWeight: 500,
                color: r.status === "Tidak Disetujui" || r.status === "Cancelled" ? "#ccc" : "#f57f17",
                cursor: r.status === "Tidak Disetujui" || r.status === "Cancelled" ? "not-allowed" : "pointer",
                textAlign: "left",
                transition: "background 0.2s"
              }}
              onMouseEnter={e => !e.currentTarget.disabled && (e.currentTarget.style.background = "#fff8e1")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              Tolak
            </button>

            <div style={{ height: "1px", background: "#f0ece4", margin: "4px 8px" }} />

            <button
              onClick={() => {
                handleHapus(r.id);
                setIsOpen(false);
              }}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "none",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: "12px",
                fontWeight: 500,
                color: "#c62828",
                cursor: "pointer",
                textAlign: "left",
                transition: "background 0.2s"
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#fff5f5")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
              Hapus
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ReservasiPage({ reservasiData, setReservasiData, fetchReservasi }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [showModal, setShowModal] = useState(false);
  const [newRes, setNewRes] = useState({
    nama: "",
    no_hp: "",
    jumlah_orang: "",
    tanggal: "",
    jam: "",
    lokasi_restoran: ""
  });

  const handleStatusChange = async (id, newStatus) => {
    try {
      const endpoint = newStatus === "Disetujui" ? "konfirmasi" : "tolak";
      const res = await fetch(`http://localhost:5000/api/reservasi/${id}/${endpoint}`, {
        method: "PUT"
      });
      if (!res.ok) throw new Error("Gagal update status");
      if (fetchReservasi) fetchReservasi();
    } catch(err) {
      alert("Error: " + err.message);
    }
  };

  const handleHapus = async (id) => {
    if (window.confirm("Hapus data reservasi ini?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/reservasi/${id}`, {
          method: "DELETE"
        });
        if (!res.ok) throw new Error("Gagal menghapus data");
        if (fetchReservasi) fetchReservasi();
      } catch (err) {
        alert("Error: " + err.message);
      }
    }
  };

  const handleAddReservasi = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/reservasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRes)
      });
      if (!res.ok) throw new Error("Gagal menambah reservasi");
      
      alert("Reservasi berhasil ditambahkan!");
      setShowModal(false);
      setNewRes({ nama: "", no_hp: "", jumlah_orang: "", tanggal: "", jam: "", lokasi_restoran: "" });
      if (fetchReservasi) fetchReservasi();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const filtered = reservasiData.filter(r => {
    const matchSearch = r.nama.toLowerCase().includes(search.toLowerCase()) || r.cabang.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "Semua" || r.status === filterStatus || (filterStatus === "Confirmed" && r.status === "Disetujui") || (filterStatus === "Cancelled" && r.status === "Tidak Disetujui");
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 style={h1Style}>Reservasi</h1>
          <p style={{ ...subStyle, marginBottom: 0 }}>Kelola semua data reservasi tamu Roestica.</p>
        </div>
        <button style={primaryBtn} onClick={() => setShowModal(true)}>+ Tambah Reservasi</button>
      </div>

      <AnimatePresence>
        {showModal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 20 }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{ ...card, width: "100%", maxWidth: 500, padding: 32, position: "relative" }}
            >
              <h2 style={{ ...h3Style, fontSize: 22, marginBottom: 24 }}>Tambah Reservasi Manual</h2>
              <form onSubmit={handleAddReservasi}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div style={{ gridColumn: "span 2" }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>NAMA TAMU</label>
                    <input required type="text" value={newRes.nama} onChange={e => setNewRes({...newRes, nama: e.target.value})} placeholder="Nama lengkap.." style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>NOMOR HP</label>
                    <input required type="text" value={newRes.no_hp} onChange={e => setNewRes({...newRes, no_hp: e.target.value})} placeholder="08..." style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>JUMLAH TAMU</label>
                    <input required type="number" value={newRes.jumlah_orang} onChange={e => setNewRes({...newRes, jumlah_orang: e.target.value})} placeholder="0" style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>TANGGAL</label>
                    <input required type="date" value={newRes.tanggal} onChange={e => setNewRes({...newRes, tanggal: e.target.value})} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>JAM</label>
                    <select 
                      required 
                      value={newRes.jam} 
                      onChange={e => setNewRes({...newRes, jam: e.target.value})} 
                      style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif", background: "#fff" }}
                    >
                      <option value="" disabled>Pilih Jam..</option>
                      {TIME_OPTIONS.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ gridColumn: "span 2" }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "#9a8a6a", marginBottom: 6, display: "block" }}>LOKASI CABANG</label>
                    <select required value={newRes.lokasi_restoran} onChange={e => setNewRes({...newRes, lokasi_restoran: e.target.value})} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e8e0d0", outline: "none", fontFamily: "'Poppins', sans-serif", background: "#fff" }}>
                      <option value="" disabled>Pilih Cabang..</option>
                      <option value="Roestica Purbalingga">Roestica Purbalingga</option>
                      <option value="Roestica Purwokerto">Roestica Purwokerto</option>
                      <option value="Roestica Banjarnegara">Roestica Banjarnegara</option>
                      <option value="Roestica Cilacap">Roestica Cilacap</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, padding: "12px", borderRadius: 10, border: "1px solid #e8e0d0", background: "#f8f5f0", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Batal</button>
                  <button type="submit" style={{ ...primaryBtn, flex: 2 }}>Simpan Reservasi</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div style={{ ...card, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0ece4", display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", background: "#faf8f4" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 280 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9a8a6a" strokeWidth="2" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input 
              placeholder="Cari nama atau cabang..." 
              value={search} 
              onChange={e => setSearch(e.target.value)}
              style={{ 
                border: "1px solid #e8e0d0", 
                borderRadius: 12, 
                padding: "10px 14px 10px 40px", 
                fontSize: 14, 
                background: "#fff", 
                outline: "none", 
                width: "100%", 
                fontFamily: "'Poppins', sans-serif",
                transition: "all 0.2s"
              }} 
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["Semua", "Confirmed", "Pending", "Cancelled"].map(s => (
              <button 
                key={s} 
                onClick={() => setFilterStatus(s)}
                style={{ 
                  padding: "8px 18px", 
                  borderRadius: 10, 
                  fontSize: 12, 
                  fontWeight: 600, 
                  cursor: "pointer", 
                  border: "1px solid", 
                  fontFamily: "'Poppins', sans-serif",
                  background: filterStatus === s ? "#1a1208" : "#fff",
                  color: filterStatus === s ? "#d4a94a" : "#9a8a6a",
                  borderColor: filterStatus === s ? "#1a1208" : "#e8e0d0",
                  transition: "all 0.2s"
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>{["ID", "Nama Tamu", "Cabang", "Tanggal", "Jam", "Tamu", "Status", "Aksi"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} style={{ borderBottom: "1px solid #f8f5f0", transition: "background 0.2s" }}>
                  <td style={{ ...tdStyle, color: "#b8892a", fontWeight: 700 }}>#{r.id}</td>
                  <td style={{ ...tdStyle, fontWeight: 600, color: "#1a1208" }}>{r.nama}</td>
                  <td style={tdStyle}>{r.cabang}</td>
                  <td style={tdStyle}>{r.tanggal}</td>
                  <td style={tdStyle}>{r.jam}</td>
                  <td style={tdStyle}><span style={{ fontWeight: 600 }}>{r.tamu}</span> <span style={{ fontSize: 11, opacity: 0.6 }}>org</span></td>
                  <td style={tdStyle}><StatusBadge status={r.status} /></td>
                  <td style={tdStyle}>
                    <ActionDropdown 
                      r={r} 
                      handleStatusChange={handleStatusChange} 
                      handleHapus={handleHapus} 
                    />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ ...tdStyle, textAlign: "center", color: "#9a8a6a", padding: 48, background: "#fff" }}>
                  <div style={{ opacity: 0.5, marginBottom: 12 }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </div>
                  <div>Tidak ada data reservasi ditemukan.</div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MenuPage() {
  const [tab, setTab] = useState("Semua");
  const filtered = tab === "Semua" ? allMenu : allMenu.filter(m => m.kategori === tab);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div><h1 style={h1Style}>Menu</h1><p style={{ ...subStyle, marginBottom: 0 }}>Kelola menu makanan dan minuman Roestica.</p></div>
        <button style={primaryBtn}>+ Tambah Menu</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["Semua","Food","Beverage"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ 
              padding: "8px 20px", 
              borderRadius: 12, 
              fontSize: 13, 
              fontWeight: 600, 
              cursor: "pointer", 
              border: "1px solid", 
              fontFamily: "'Poppins', sans-serif",
              background: tab === t ? "#1a1208" : "#fff",
              color: tab === t ? "#d4a94a" : "#9a8a6a",
              borderColor: tab === t ? "#1a1208" : "#e8e0d0",
              transition: "all 0.2s"
            }}>
            {t} {t !== "Semua" && <span style={{ marginLeft: 6, opacity: 0.6, fontSize: 11 }}>({allMenu.filter(m => m.kategori === t).length})</span>}
          </button>
        ))}
      </div>

      <div style={{ ...card, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>{["#","Nama Menu","Kategori","Harga","Badge","Stok","Aksi"].map(h => <th key={h} style={thStyle}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m.id} style={{ borderBottom: "1px solid #f8f5f0" }}>
                <td style={{ ...tdStyle, color: "#b8892a", fontWeight: 700 }}>{i+1}</td>
                <td style={{ ...tdStyle, fontWeight: 600, color: "#1a1208" }}>{m.nama}</td>
                <td style={tdStyle}>
                  <span style={{ 
                    background: m.kategori === "Food" ? "#fff4e5" : "#e5f1fd", 
                    color: m.kategori === "Food" ? "#a67c00" : "#0056b3", 
                    padding: "4px 12px", 
                    borderRadius: "8px", 
                    fontSize: "11px", 
                    fontWeight: 700, 
                    fontFamily: "'Poppins', sans-serif",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px"
                  }}>
                    {m.kategori}
                  </span>
                </td>
                <td style={{ ...tdStyle, fontWeight: 700, color: "#1a1208" }}>{rp(m.harga)}</td>
                <td style={tdStyle}>{m.badge ? <span style={{ background: "#FDE04715", color: "#856404", border: "1px solid #ffeeba", padding: "4px 12px", borderRadius: "8px", fontSize: "11px", fontWeight: 700 }}>{m.badge}</span> : <span style={{ color: "#ccc" }}>—</span>}</td>
                <td style={tdStyle}><StatusBadge status={m.stok} /></td>
                <td style={tdStyle}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={actionBtn("#1565c0")}>Edit</button>
                    <button style={actionBtn("#c62828")}>Hapus</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LokasiPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div><h1 style={h1Style}>Lokasi</h1><p style={{ ...subStyle, marginBottom: 0 }}>Kelola cabang-cabang restoran Roestica.</p></div>
        <button style={primaryBtn}>+ Tambah Cabang</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {defaultLokasiData.map(l => (
          <motion.div 
            key={l.id} 
            whileHover={{ y: -4 }}
            style={{ ...card, padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#f5f0e5", color: "#b8892a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#1a1208", fontFamily: "'Poppins', sans-serif" }}>{l.nama}</div>
                  <div style={{ fontSize: 12, color: "#9a8a6a" }}>ID: CAB-00{l.id}</div>
                </div>
              </div>
              <StatusBadge status={l.status} />
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9a8a6a" strokeWidth="2" style={{ marginTop: 3, flexShrink: 0 }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <div style={{ fontSize: 13, color: "#4a3e2e", lineHeight: 1.5 }}>{l.alamat}</div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9a8a6a" strokeWidth="2" style={{ flexShrink: 0 }}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <div style={{ fontSize: 13, color: "#4a3e2e" }}>{l.telp}</div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, paddingTop: 16, borderTop: "1px solid #f8f5f0" }}>
              <button style={{ ...actionBtn("#1565c0"), flex: 1 }}>Edit Detail</button>
              <button style={{ ...actionBtn(l.status === "Buka" ? "#f57f17" : "#2e7d32"), flex: 1 }}>{l.status === "Buka" ? "Set Tutup" : "Set Buka"}</button>
              <button style={{ ...actionBtn("#c62828"), padding: "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function LayananPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div><h1 style={h1Style}>Layanan</h1><p style={{ ...subStyle, marginBottom: 0 }}>Kelola kategori dan layanan yang tersedia di Roestica.</p></div>
        <button style={primaryBtn}>+ Tambah Layanan</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
        {defaultLayananData.map(s => (
          <motion.div 
            key={s.nama} 
            whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,0,0,0.05)" }}
            style={{ ...card, padding: "24px", display: "flex", alignItems: "flex-start", gap: 20 }}
          >
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #1a1208 0%, #2a1d0d 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#d4a94a", fontSize: 24, flexShrink: 0, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              {s.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#1a1208", fontFamily: "'Poppins', sans-serif" }}>{s.nama}</span>
                <StatusBadge status={s.status} />
              </div>
              <p style={{ margin: "0 0 20px", fontSize: 13, color: "#6a5a3a", lineHeight: 1.6 }}>{s.desc}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={actionBtn("#1565c0")}>Edit</button>
                <button style={actionBtn(s.status === "Aktif" ? "#f57f17" : "#2e7d32")}>{s.status === "Aktif" ? "Nonaktifkan" : "Aktifkan"}</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TestimoniPage() {
  const [filter, setFilter] = useState("Semua");
  const filtered = filter === "Semua" ? defaultTestimoniData : defaultTestimoniData.filter(t => t.status === filter);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div><h1 style={h1Style}>Testimoni</h1><p style={{ ...subStyle, marginBottom: 0 }}>Moderasi ulasan dan testimoni pelanggan.</p></div>
        <div style={{ display: "flex", gap: 8 }}>
          {["Semua","Published","Pending"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ 
                padding: "8px 18px", 
                borderRadius: 12, 
                fontSize: 12, 
                fontWeight: 600, 
                cursor: "pointer", 
                border: "1px solid", 
                fontFamily: "'Poppins', sans-serif",
                background: filter === f ? "#1a1208" : "#fff",
                color: filter === f ? "#d4a94a" : "#9a8a6a",
                borderColor: filter === f ? "#1a1208" : "#e8e0d0",
                transition: "all 0.2s"
              }}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
        {filtered.map(t => (
          <motion.div 
            key={t.id} 
            whileHover={{ x: 4 }}
            style={{ ...card, padding: "24px", display: "flex", gap: 20, alignItems: "flex-start" }}
          >
            <div style={{ width: 50, height: 50, borderRadius: "16px", background: "linear-gradient(135deg, #b8892a 0%, #9a7322 100%)", color: "#fff", fontWeight: 700, fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 10px rgba(184,137,42,0.2)" }}>
              {t.nama[0]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div>
                  <span style={{ fontWeight: 700, color: "#1a1208", fontSize: 16 }}>{t.nama}</span>
                  <div style={{ color: "#b8892a", fontSize: 14, marginTop: 2 }}>{"★".repeat(t.rating)}{"☆".repeat(5-t.rating)}</div>
                </div>
                <StatusBadge status={t.status} />
              </div>
              <p style={{ margin: "12px 0", fontSize: 14, color: "#4a3e2e", fontStyle: "italic", lineHeight: 1.6, background: "#faf8f4", padding: "12px 16px", borderRadius: "12px", borderLeft: "4px solid #b8892a" }}>"{t.pesan}"</p>
              <div style={{ fontSize: 12, color: "#9a8a6a", fontWeight: 500 }}>Diterima pada {t.tanggal}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
              {t.status === "Pending" && <button style={{ ...actionBtn("#2e7d32"), width: "100%" }}>Publish</button>}
              <button style={{ ...actionBtn("#c62828"), width: "100%" }}>Hapus</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}



// ── ROOT ───────────────────────────────────────────────────────────────────

export default function Admin() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [reservasiData, setReservasiData] = useState([]);

  const fetchReservasi = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/reservasi");
      const data = await res.json();
      // Mapping database fields to component fields if needed
      const mappedData = data.map(item => ({
        id: item.id,
        nama: item.nama,
        cabang: item.lokasi_restoran,
        tanggal: item.tanggal,
        jam: formatJam(item.jam),
        tamu: item.jumlah_orang,
        status: item.status
      }));
      setReservasiData(mappedData);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
  };

  useEffect(() => {
    // Check login status from localStorage
    const loginStatus = localStorage.getItem('isAdminLoggedIn') === 'true';
    if (!loginStatus) {
      navigate('/auth');
    } else {
      setIsLoggedIn(true);
    }
  }, [navigate]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchReservasi();
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      localStorage.removeItem('isAdminLoggedIn');
      window.location.href = '/';
    }
  };

  if (!isLoggedIn) {
    return null; // Akan diredirect oleh useEffect
  }

  return (
    <div className="admin-panel" style={{ display: "flex", minHeight: "100vh", fontFamily: "'Poppins', sans-serif", background: "#f7f4ef" }}>

      {/* Sidebar */}
      <aside style={{ 
        width: collapsed ? 80 : 260, 
        background: "#1a1208", 
        color: "#f0e6c8", 
        display: "flex", 
        flexDirection: "column", 
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)", 
        overflow: "hidden", 
        flexShrink: 0, 
        position: "sticky", 
        top: 0, 
        height: "100vh", 
        boxShadow: "4px 0 25px rgba(0,0,0,0.2)",
        zIndex: 20
      }}>
        <div style={{ 
          padding: collapsed ? "24px 0" : "24px 24px 16px", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: collapsed ? "center" : "flex-start",
          gap: 12, 
          flexShrink: 0 
        }}>
          <div style={{ 
            width: 40, 
            height: 40, 
            borderRadius: 12, 
            background: "linear-gradient(135deg, #b8892a 0%, #9a7322 100%)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            fontWeight: 800, 
            fontSize: 20, 
            flexShrink: 0, 
            color: "#fff",
            boxShadow: "0 4px 10px rgba(184, 137, 42, 0.3)"
          }}>R</div>
          {!collapsed && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: 1, color: "#fff", whiteSpace: "nowrap", lineHeight: 1.1 }}>ROESTICA</span>
              <span style={{ fontSize: 10, color: "#b8892a", fontWeight: 700, letterSpacing: 1 }}>RESTAURANT</span>
            </div>
          )}
        </div>

        {!collapsed && <div style={{ padding: "16px 24px 8px", fontSize: 11, color: "rgba(184, 137, 42, 0.5)", letterSpacing: 1.5, fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>MAIN MENU</div>}

        <nav style={{ flex: 1, padding: "8px 12px" }}>
          {sidebarItems.map(item => (
            <motion.button 
              key={item.id} 
              onClick={() => setActive(item.id)}
              whileHover={{ x: 4, background: active === item.id ? "#b8892a" : "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.98 }}
              style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 14, 
                width: "100%", 
                padding: "12px 16px", 
                borderRadius: 12,
                justifyContent: collapsed ? "center" : "flex-start", 
                border: "none", 
                cursor: "pointer", 
                background: active === item.id ? "#b8892a" : "transparent", 
                color: active === item.id ? "#fff" : "rgba(240, 230, 200, 0.6)", 
                fontSize: 14, 
                fontFamily: "'Poppins', sans-serif", 
                textAlign: "left", 
                transition: "all 0.2s ease",
                marginBottom: 4,
                boxShadow: active === item.id ? "0 4px 12px rgba(184, 137, 42, 0.2)" : "none"
              }}
            >
              <span style={{ flexShrink: 0 }}>{item.svg}</span>
              {!collapsed && <span style={{ whiteSpace: "nowrap", fontWeight: active === item.id ? 600 : 500 }}>{item.label}</span>}
            </motion.button>
          ))}
        </nav>

        <div style={{ padding: "12px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <motion.button 
            onClick={handleLogout} 
            whileHover={{ background: "rgba(192, 80, 74, 0.1)" }}
            style={{ 
              width: "100%",
              padding: "12px 16px", 
              background: "none", 
              border: "none", 
              borderRadius: 12,
              color: "#f87171", 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center", 
              gap: 14, 
              fontSize: "14px", 
              fontWeight: 600, 
              fontFamily: "'Poppins', sans-serif" 
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            {!collapsed && <span>Logout</span>}
          </motion.button>

          <button onClick={() => setCollapsed(c => !c)}
            style={{ 
              width: "100%",
              padding: "12px", 
              marginTop: 8,
              background: "rgba(255,255,255,0.03)", 
              border: "none", 
              borderRadius: 12,
              color: "rgba(240, 230, 200, 0.4)", 
              cursor: "pointer", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              transition: "all 0.2s"
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {collapsed ? <polyline points="9 18 15 12 9 6"/> : <polyline points="15 18 9 12 15 6"/>}
            </svg>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, height: "100vh" }}>
        <header style={{ 
          background: "#fff", 
          padding: "0 40px", 
          height: 70, 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between", 
          borderBottom: "1px solid #f0ece4", 
          position: "sticky", 
          top: 0, 
          zIndex: 10, 
          flexShrink: 0, 
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)" 
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 14, fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#9a8a6a", fontWeight: 500 }}>Admin</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9a8a6a" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              <span style={{ color: "#1a1208", fontWeight: 700, textTransform: "capitalize" }}>{active}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ textAlign: "right", display: "none", md: "block" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1a1208", lineHeight: 1 }}>Administrator</div>
              <div style={{ fontSize: 11, color: "#9a8a6a", marginTop: 4 }}>Super Admin Access</div>
            </div>
            <div style={{ 
              width: 44, 
              height: 44, 
              borderRadius: 14, 
              background: "linear-gradient(135deg, #f5f0e5 0%, #e8e0d0 100%)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              color: "#b8892a", 
              fontWeight: 800, 
              fontSize: 16, 
              fontFamily: "'Poppins', sans-serif",
              border: "1px solid rgba(184, 137, 42, 0.1)"
            }}>A</div>
          </div>
        </header>

        <main style={{ padding: "40px", flex: 1, overflowY: "auto", background: "#fcfaf7" }}>
          <AnimatePresence mode="wait">
            <motion.div key={active} {...pageTransition}>
              {active === "dashboard" && <DashboardPage reservasiData={reservasiData} setActive={setActive} />}
              {active === "reservasi" && <ReservasiPage reservasiData={reservasiData} setReservasiData={setReservasiData} fetchReservasi={fetchReservasi} />}
              {active === "menu"      && <MenuPage />}
              {active === "lokasi"    && <LokasiPage />}
              {active === "layanan"   && <LayananPage />}
              {active === "testimoni" && <TestimoniPage />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
