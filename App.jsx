import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Testimoni from './components/Testimoni';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Services from './pages/Services';
import Location from './pages/Location';
import Reservasi from './pages/Reservasi';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import './App.css';

function AppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isAuth = location.pathname.startsWith('/auth');
  const hideLayout = isAdmin || isAuth;

  return (
    <>
      <ScrollToTop />
      {!hideLayout && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/services" element={<Services />} />
          <Route path="/location" element={<Location />} />
          <Route path="/reservasi" element={<Reservasi />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>
      {!hideLayout && <Testimoni />}
      {!hideLayout && <Footer />}
      {!hideLayout && <BackToTop />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
