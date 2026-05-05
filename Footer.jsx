import React from 'react';
import iconwa from '../assets/iconwa.png';

const contacts = [
  { loc: "ROESTICA PURBALINGGA",  phone: "0813-8950-362", wa: "6281389503620" },
  { loc: "ROESTICA BANJARNEGARA", phone: "0813-8950-362", wa: "6281389503620" },
  { loc: "ROESTICA PURWOKERTO",   phone: "0813-9876-424", wa: "6281398764240" },
  { loc: "ROESTICA CILACAP",      phone: "0813-9876-424", wa: "6281398764240" },
];

const hours = [
  { day: "SENIN",  time: "08.00 - 21.00" },
  { day: "SELASA", time: "08.00 - 21.00" },
  { day: "RABU",   time: "08.00 - 21.00" },
  { day: "KAMIS",  time: "08.00 - 21.00" },
  { day: "JUMAT",  time: "08.00 - 21.00" },
  { day: "SABTU",  time: "09.00 - 22.00" },
  { day: "MINGGU", time: "09.00 - 22.00" },
];

const Footer = () => (
  <>
    {/* Main Footer */}
    <footer id="contact" style={{ background: '#000', color: '#fff', padding: '60px 0 0' }}>
      <div className="container">
        <div className="row">

          {/* CONTACT */}
          <div className="col-md-7">
            <h6 style={{
              color: '#FDE047', letterSpacing: '6px', fontWeight: 700,
              fontSize: '0.85rem', marginBottom: '28px', textAlign: 'center'
            }}>
              C O N T A C T
            </h6>
            <div className="row">
              {contacts.map((c, i) => (
                <div className="col-6 mb-4" key={i}>
                  <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem', marginBottom: '4px', letterSpacing: '0.5px' }}>
                    {c.loc}
                  </p>
                  <a
                    href={`https://wa.me/${c.wa}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#FDE047', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem' }}
                  >
                    {c.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* OPENING HOURS */}
          <div className="col-md-5">
            <h6 style={{
              color: '#FDE047', letterSpacing: '6px', fontWeight: 700,
              fontSize: '0.85rem', marginBottom: '28px', textAlign: 'center'
            }}>
              O P E N I N G &nbsp; H O U R S
            </h6>
            <div>
              {hours.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between',
                  color: '#fff', fontSize: '0.9rem', marginBottom: '8px',
                  fontWeight: 600, letterSpacing: '0.5px',
                }}>
                  <span>{item.day}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div style={{
        borderTop: '1px solid #222', marginTop: '40px',
        padding: '18px 0', textAlign: 'center',
      }}>
        <p style={{ color: '#888', fontSize: '0.85rem', margin: 0 }}>
          ©2026 Roestica Restaurant
        </p>
      </div>
    </footer>

    {/* Floating WhatsApp */}
    <a
      href="https://wa.me/6282138823610"
      target="_blank"
      rel="noreferrer"
      className="floating-wa"
    >
      <div className="wa-button-circle">
        <img src={iconwa} alt="WhatsApp" height="44" width="44" style={{ objectFit: 'contain' }} />
      </div>
      <div className="wa-text-box">Need Help? Chat with us</div>
    </a>
  </>
);

export default Footer;
