"use client";

import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer style={{
      backgroundColor: '#000000',
      color: 'rgba(255, 255, 255, 0.7)',
      padding: '6rem 2rem 3rem 2rem',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '4rem',
        marginBottom: '4rem'
      }}>
        {/* Brand & Socials */}
        <div>
          <h2 style={{
            color: '#FFFFFF',
            fontSize: '2rem',
            fontFamily: 'var(--font-heading)',
            marginBottom: '1rem'
          }}>
            Pratarasa
          </h2>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.6 }}>
            A Festival of Flavors.<br/>
            Redefining traditional Indian dining with a modern, luxurious touch.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>Instagram</a>
            <a href="#" style={{ color: '#FFFFFF', borderBottom: '1px solid rgba(255, 255, 255, 0.2)' }}>Facebook</a>
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Find Us</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <MapPin size={20} color="#FFFFFF" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <span>
                6-103/82, Gulmohar Park Colony,<br/>
                Lingampally, Hyderabad,<br/>
                Telangana, 500019
              </span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Contact</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Phone size={20} color="#FFFFFF" />
              <span>Owner Contact: <strong style={{ color: '#fff' }}>9177422402</strong></span>
            </li>
            <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Mail size={20} color="#FFFFFF" />
              <span>reservations@pratarasa.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        fontSize: '0.9rem'
      }}>
        © {new Date().getFullYear()} Pratarasa Dining. All Rights Reserved.
      </div>
    </footer>
  );
}
