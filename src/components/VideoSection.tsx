"use client";

import React, { useRef, useState } from 'react';
import { Play } from 'lucide-react';

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <section id="video" style={{ padding: '40px 20px 80px 20px', background: 'var(--bg-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '30px' }}>
      
      <div style={{ maxWidth: '1250px', width: '100%', padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h2 style={{ fontSize: 'clamp(2.2rem, 8vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, color: 'var(--text-color)' }}>
          Entenda o que você <br className="mobile-break" /><span style={{ color: 'var(--accent-color)' }}>acaba de ganhar</span>
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.5, fontWeight: 500, maxWidth: '800px', margin: '0 auto' }}>
          Veja o vídeo e depois acesse aqui para receber sua IA DE GRAÇA por trinta dias <br className="desktop-break" /> para testar e comprovar seus resultados.
        </p>
      </div>

      {/* Video Player com Overlay */}
      <div style={{
        width: '100%',
        maxWidth: '1050px',
        padding: '0 2rem',
        margin: '0 auto',
      }}>
        <div style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16/9',
          borderRadius: '24px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.05)',
          overflow: 'hidden',
          backgroundColor: '#111'
        }}>
          <video 
            ref={videoRef}
            controls 
            preload="metadata"
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block'
            }}
          >
            <source src="https://zqbteazpirbktxbmhzog.supabase.co/storage/v1/object/public/Mya%20-%20Sai/WhatsApp%20Video%202026-06-07%20at%2016.28.51.mp4" type="video/mp4" />
            Seu navegador não suporta a tag de vídeo.
          </video>

          {/* Botão de Play Personalizado (aparece apenas quando pausado) */}
          {!isPlaying && (
            <div 
              onClick={handlePlayClick}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--btn-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(135, 176, 5, 0.4)',
                cursor: 'pointer',
                zIndex: 10,
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'}
            >
              <Play size={36} color="white" fill="white" style={{ marginLeft: '6px' }} />
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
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
            boxShadow: '0 4px 15px rgba(135, 176, 5, 0.2)'
          }}
          className="utmify-checkout btn-mobile-hero"
        >
          <span>Quero testar minha IA de atendimento de graça</span>
        </a>
      </div>

    </section>
  );
}
