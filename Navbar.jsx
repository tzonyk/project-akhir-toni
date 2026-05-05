import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
 
const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeScroll, setActiveScroll] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
 
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const userLoggedIn = localStorage.getItem('isUserLoggedIn') === 'true';
        if (userLoggedIn) {
            setIsLoggedIn(true);
            const userData = JSON.parse(localStorage.getItem('userData') || '{}');
            setUserName(userData.username || 'User');
        }
    }, []);
 
    useEffect(() => {
        setIsOpen(false);
        setShowDropdown(false);
    }, [location.pathname]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setShowDropdown(false);
        if (showDropdown) {
            document.addEventListener('click', handleClickOutside);
        }
        return () => document.removeEventListener('click', handleClickOutside);
    }, [showDropdown]);
 
    const scrollTo = (id) => {
        setActiveScroll(id);
        setIsOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            navigate('/');
            setTimeout(() => {
                const target = document.getElementById(id);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300);
        }
    };
 
    return (
        <nav
            className={`navbar navbar-expand-lg ${isScrolled ? 'scrolled' : ''}`}
            style={{
                borderBottom: '4px solid #3498db',
                background: '#fff',
                padding: '15px 0',
            }}
        >
            <div className="container">
                <Link
                    className="navbar-brand"
                    to="/"
                    style={{
                        fontFamily: 'Playfair Display, serif',
                        fontSize: '2rem',
                        color: '#B87333',
                        fontWeight: 700,
                        letterSpacing: '2px',
                    }}
                >
                    ROESTICA
                </Link>
 
                <button
                    className="navbar-toggler border-0 shadow-none"
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span
                        className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'} fs-2`}
                        style={{ color: '#B87333' }}
                    ></span>
                </button>
 
                <div className={`collapse navbar-collapse justify-content-center ${isOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav gap-lg-3 text-center mt-3 mt-lg-0">
                        <li className="nav-item">
                            <NavLink className="nav-link-custom" to="/" end onClick={() => setActiveScroll('')}>ABOUT</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link-custom" to="/menu">MENU</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link-custom" to="/services">SERVICE</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link-custom" to="/location">LOCATION</NavLink>
                        </li>
                        <li className="nav-item">
                            <span className="nav-link-custom" style={{ cursor: 'pointer' }} onClick={() => scrollTo('testimoni')}>TESTIMONI</span>
                        </li>
                        <li className="nav-item">
                            <span className="nav-link-custom" style={{ cursor: 'pointer' }} onClick={() => scrollTo('contact')}>CONTACT</span>
                        </li>
 
                        {/* Mobile Auth */}
                        <li className="nav-item d-lg-none mt-3 pt-2" style={{ borderTop: '1px solid #f0ece4' }}>
                            {isLoggedIn ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                    <span style={{ fontSize: '14px', color: '#B87333', fontWeight: 'bold' }}>Halo, {userName}</span>
                                    <button 
                                        onClick={() => {
                                            localStorage.removeItem('isUserLoggedIn');
                                            localStorage.removeItem('userData');
                                            window.location.href = '/auth';
                                        }}
                                        style={{ background: 'none', border: 'none', color: '#9a8a6a', fontSize: '12px', textDecoration: 'underline' }}
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <NavLink
                                    to="/auth"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontSize: '0.8rem',
                                        color: '#a09080',
                                        letterSpacing: '1.5px',
                                        textDecoration: 'none',
                                        fontWeight: 600,
                                    }}
                                >
                                    LOGIN / REGISTER
                                </NavLink>
                            )}
                        </li>
                    </ul>
                </div>
 
                {/* Desktop */}
                <div className="d-none d-lg-flex align-items-center gap-3">
                    <Link to="/reservasi" className="btn-reservasi-custom">
                        Reservasi
                    </Link>
                    {/* Profile Icon Button */}
                    <div style={{ position: 'relative' }}>
                        <button
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                if (isLoggedIn) {
                                    setShowDropdown(d => !d);
                                } else {
                                    navigate('/auth');
                                }
                            }}
                            title={isLoggedIn ? userName : 'Login / Register'}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 38,
                                height: 38,
                                borderRadius: '50%',
                                border: `1.5px solid ${isLoggedIn ? '#B87333' : '#d6cbbf'}`,
                                background: isLoggedIn ? '#B87333' : 'transparent',
                                color: isLoggedIn ? '#fff' : '#a09080',
                                cursor: 'pointer',
                                transition: 'all 0.25s ease',
                                flexShrink: 0,
                            }}
                        >
                            {isLoggedIn ? (
                                <span style={{ fontWeight: 700, fontSize: 15 }}>{userName.charAt(0).toUpperCase()}</span>
                            ) : (
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                </svg>
                            )}
                        </button>

                        {/* Dropdown */}
                        {showDropdown && isLoggedIn && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 10px)',
                                    right: 0,
                                    background: '#fff',
                                    border: '1px solid #e8e0d0',
                                    borderRadius: 12,
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                                    minWidth: 180,
                                    zIndex: 999,
                                    overflow: 'hidden',
                                }}
                            >
                                <div style={{ padding: '14px 16px', borderBottom: '1px solid #f0ece4' }}>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: '#3a2e18' }}>{userName}</div>
                                    <div style={{ fontSize: 11, color: '#9a8a6a' }}>User aktif</div>
                                </div>
                                <button
                                    onClick={() => {
                                        localStorage.removeItem('isUserLoggedIn');
                                        localStorage.removeItem('userData');
                                        window.location.href = '/auth';
                                    }}
                                    style={{ display: 'block', width: '100%', padding: '12px 16px', background: 'none', border: 'none', textAlign: 'left', fontSize: 13, color: '#c0504a', cursor: 'pointer', fontWeight: 600 }}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
 
export default Navbar;
 