"use client";

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function EraSection() {
  return (
    <section id="era" style={{
      padding: '60px 20px',
      background: 'transparent', // Fundo agora passa para o elemento interno
      display: 'flex',
      justifyContent: 'center'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1150px', // Aumentado um pouco para dar mais fôlego
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'stretch',
        gap: '40px',
        background: '#0a2a30', 
        borderRadius: '32px', 
        paddingTop: '40px', 
        paddingLeft: 'clamp(20px, 4vw, 50px)',
        paddingRight: 'clamp(20px, 4vw, 50px)',
        paddingBottom: '0', 
        overflow: 'hidden', 
        color: '#fff',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>

        {/* Left Column */}
        <div 
          className="era-mobile-spacing"
          style={{
            flex: '1 1 400px', // Reduzido flex-basis para evitar quebra (wrap) no desktop
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center', 
            gap: '30px', 
            paddingBottom: '60px' 
          }}>
          <h2 style={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', 
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.3,
            margin: 0
          }}>
            Leve seu negócio para a era <br /> da inteligência artificial <span style={{ color: '#22d3ee' }}>estratégica para:</span>
          </h2>

          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px' 
          }}>
            {[
              "Reduzir custos",
              "Aumentar o faturamento",
              "Automatizar o atendimento",
              "Reduzir equipe",
              "Melhorar a sua performance"
            ].map((item, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '1.15rem',
                fontWeight: 500,
                color: '#e2e8f0',
                fontFamily: "'Manrope', sans-serif"
              }}>
                <CheckCircle2 color="#22d3ee" size={24} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '10px' }}>
            <a
              href="https://wa.me/5511964435210?text=Ol%C3%A1!%20Gostaria%20de%20testar%20minha%20IA%20de%20gra%C3%A7a."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--btn-color)',
                color: '#fff',
                padding: '16px 34px',
                borderRadius: '40px',
                fontWeight: 600,
                fontSize: '1.15rem', 
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                boxShadow: '0 4px 15px rgba(135, 176, 5, 0.2)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                width: '100%',
                maxWidth: '100%' 
              }}
              className="utmify-checkout btn-mobile-hero"
            >
              <span>Quero testar minha IA de atendimento de graça</span>
            </a>
          </div>
        </div>

        {/* Right Column */}
        <div style={{
          flex: '1 1 400px', // Reduzido flex-basis para não empurrar para a próxima linha
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end' // Empurra a imagem para baixo
        }}>
          <img
            src="https://zqbteazpirbktxbmhzog.supabase.co/storage/v1/object/public/Mya%20-%20Sai/ATENDIMENTO%20PERSONALIZADO%20(4).png"
            alt="Equipe Mya"
            style={{
              width: '140%',
              maxWidth: '1120px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
              display: 'block',
              marginBottom: '-05px', // Valor negativo puxa a imagem para fora (para baixo), colando no fundo do card
              transform: 'translateY(5px)' // Micro ajuste para garantir que encoste no footer
            }}
          />
        </div>

      </div>
    </section>
  );
}
