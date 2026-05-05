import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ identifier: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleToggle = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setForm({ identifier: '', username: '', email: '', password: '' });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Mode Login
        const res = await fetch("http://localhost:5000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ identifier: form.identifier, password: form.password })
        });
        const data = await res.json();
        
        if (res.ok && data.success) {
          // Save login info
          if (data.role === 'admin') {
            localStorage.setItem('isAdminLoggedIn', 'true');
            // Jika sebelumnya mencoba ke /admin, kembalikan ke sana. Kalau tidak, ke /admin juga
            navigate(location.state?.from?.pathname || '/admin');
          } else {
            localStorage.setItem('isUserLoggedIn', 'true');
            localStorage.setItem('userData', JSON.stringify(data.user));
            navigate('/');
          }
        } else {
          setError(data.message || "Gagal login. Periksa kembali data Anda.");
        }
      } else {
        // Mode Register
        const res = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: form.username, email: form.email, password: form.password })
        });
        const data = await res.json();
        
        if (res.ok && data.success) {
          setSuccess("Registrasi berhasil! Silakan login.");
          setIsLogin(true);
          setForm({ identifier: '', username: '', email: '', password: '' });
        } else {
          setError(data.message || "Gagal melakukan registrasi.");
        }
      }
    } catch (err) {
      console.error(err);
      setError("Gagal terhubung ke server. Pastikan backend menyala.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f7f4ef", fontFamily: "'Georgia', serif" }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ background: "#fff", borderRadius: "16px", padding: "40px", width: "100%", maxWidth: "420px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #e8e0d0" }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ width: 50, height: 50, borderRadius: 12, background: "#b8892a", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 24, margin: "0 auto 15px", color: "#1a1208" }}>R</div>
          <h2 style={{ color: "#3a2e18", margin: "0 0 5px", fontSize: "1.8rem" }}>Roestica</h2>
          <p style={{ fontSize: "14px", color: "#9a8a6a", margin: 0 }}>
            {isLogin ? "Masuk ke akun Anda" : "Buat akun baru"}
          </p>
        </div>

        {/* Toggle Login/Register */}
        <div style={{ display: "flex", background: "#f0ece4", borderRadius: "8px", padding: "4px", marginBottom: "24px" }}>
          <button 
            type="button"
            onClick={() => !isLogin && handleToggle()}
            style={{ flex: 1, padding: "8px 0", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: isLogin ? 700 : 500, background: isLogin ? "#fff" : "transparent", color: isLogin ? "#3a2e18" : "#9a8a6a", boxShadow: isLogin ? "0 2px 5px rgba(0,0,0,0.05)" : "none", cursor: "pointer", transition: "all 0.2s" }}
          >
            Login
          </button>
          <button 
            type="button"
            onClick={() => isLogin && handleToggle()}
            style={{ flex: 1, padding: "8px 0", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: !isLogin ? 700 : 500, background: !isLogin ? "#fff" : "transparent", color: !isLogin ? "#3a2e18" : "#9a8a6a", boxShadow: !isLogin ? "0 2px 5px rgba(0,0,0,0.05)" : "none", cursor: "pointer", transition: "all 0.2s" }}
          >
            Register
          </button>
        </div>
        
        {error && <div style={{ background: "#fee2e2", color: "#991b1b", padding: "10px", borderRadius: "8px", fontSize: "13px", marginBottom: "20px", textAlign: "center" }}>{error}</div>}
        {success && <div style={{ background: "#e8f5e0", color: "#2d6a1a", padding: "10px", borderRadius: "8px", fontSize: "13px", marginBottom: "20px", textAlign: "center" }}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} style={{ marginBottom: "16px", overflow: 'hidden' }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a2e18", marginBottom: "6px" }}>Username</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} required={!isLogin} placeholder="Contoh: budisantoso" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e8e0d0", outline: "none", fontSize: "14px", background: "#faf7f2" }} />
            </motion.div>
          )}

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a2e18", marginBottom: "6px" }}>
              {isLogin ? "Username atau Email" : "Email"}
            </label>
            <input type={isLogin ? "text" : "email"} name={isLogin ? "identifier" : "email"} value={isLogin ? form.identifier : form.email} onChange={handleChange} required placeholder={isLogin ? "Masukkan username atau email" : "Contoh: budi@gmail.com"} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e8e0d0", outline: "none", fontSize: "14px", background: "#faf7f2" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#3a2e18", marginBottom: "6px" }}>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Masukkan password Anda" style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e8e0d0", outline: "none", fontSize: "14px", background: "#faf7f2" }} />
          </div>

          <button type="submit" style={{ background: "#1a1208", color: "#d4a94a", border: "none", borderRadius: "8px", padding: "14px", width: "100%", fontSize: "14px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            {isLogin ? "Login " : "Register"}
          </button>
        </form>

        {isLogin && (
          <div style={{ marginTop: "20px", textAlign: "center" }}>
             <button onClick={() => navigate('/')} style={{ background: "none", border: "none", color: "#9a8a6a", fontSize: "13px", cursor: "pointer", textDecoration: "underline" }}>
               Kembali ke Beranda
             </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
