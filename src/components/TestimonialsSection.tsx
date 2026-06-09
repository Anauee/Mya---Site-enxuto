"use client";

import React from 'react';

const testimonials = [
  {
    text: '"Estou iniciando agora com o CRM e a experiência está sendo muito boa, sistema fácil de utilizar e o suporte muito bom. Super indico."',
    highlight: 'Fácil de usar e suporte nota 10',
    name: 'Ariane Souza',
    type: 'Avaliação no Google',
    initial: 'A',
    bgColor: '#e0f2fe'
  },
  {
    text: '"Excelente experiência. O atendimento é extremamente ágil, claro e eficiente. A equipe responde rápido."',
    highlight: 'Atendimento ágil, claro e eficiente',
    name: 'Juliana Gelesky',
    type: 'Avaliação no Google',
    initial: 'J',
    bgColor: '#e0f2fe'
  },
  {
    text: '"Estamos com a Kyra há pouco mais de um mês e, pra nossa empresa, está sendo um diferencial muito grande."',
    highlight: 'Um diferencial muito grande pra empresa',
    name: 'Ana Paula Senna',
    type: 'Local Guide no Google',
    initial: 'A',
    bgColor: '#e0f2fe'
  }
];

export default function TestimonialsSection() {
  return (
    <section style={{ padding: '80px 20px', backgroundColor: '#ffffff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ 
            fontSize: 'clamp(2rem, 4vw, 2.5rem)', 
            fontWeight: 800, 
            color: '#111827', 
            marginBottom: '16px',
            fontFamily: "'Manrope', sans-serif",
            letterSpacing: '-0.02em'
          }}>
            Quem usa, <span style={{ color: 'var(--accent-color)' }}>não <br /> volta atrás</span>
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1rem', color: '#4b5563', fontFamily: "'Manrope', sans-serif" }}>
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <span style={{ fontWeight: 500 }}>Avaliações reais no Google · 5,0 <span style={{color: '#6b7280'}}>★★★★★</span></span>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'center' }}>
          {testimonials.map((test, index) => (
            <div key={index} style={{
              flex: '1 1 300px',
              maxWidth: '360px',
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
              border: '1px solid #f1f5f9',
              display: 'flex',
              flexDirection: 'column',
              fontFamily: "'Manrope', sans-serif"
            }}>
              <div style={{ color: '#fbbf24', marginBottom: '20px', letterSpacing: '2px', fontSize: '1.2rem' }}>
                ★★★★★
              </div>
              
              <p style={{ fontSize: '1rem', color: '#4b5563', lineHeight: 1.6, marginBottom: '20px', flexGrow: 1 }}>
                {test.text}
              </p>
              
              <p style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0d9488', marginBottom: '32px' }}>
                {test.highlight}
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: test.bgColor, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: '#0369a1'
                }}>
                  {test.initial}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#111827' }}>{test.name}</h4>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '2px' }}>
                    {test.type} · ★★★★★
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
