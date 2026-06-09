"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCheck, ChevronDown } from 'lucide-react';
import './Hero.css';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const roles = ["SDR", "vendedor", "atendente"];
const HERO_VIDEO_URL = "https://zqbteazpirbktxbmhzog.supabase.co/storage/v1/object/public/Mya%20-%20Sai/video%20do%20site%201.mp4";
// const HERO_VIDEO_URL_ALTERNATIVE = "https://zqbteazpirbktxbmhzog.supabase.co/storage/v1/object/public/Mya%20-%20Sai/video%202.mp4";
const HERO_VIDEO_SCROLL_DISTANCE = "+=35%";

const MESSAGES = [
  { type: 'bot', text: 'Olá! Eu sou a Mya, sua atendente virtual. Como posso te ajudar hoje?', time: '14:00' },
  { type: 'user', text: 'Oi Mya, gostaria de agendar uma consulta.', time: '14:01' },
  { type: 'bot', text: 'Perfeito! Sua consulta foi agendada para terça-feira às 14:00 horas. ✅', time: '14:01' },
];

const MSG_HEIGHT = 100; // Increased from 90 to match new padding and font size

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const secondLineRef = useRef<HTMLDivElement>(null);
  const innerChatRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  // Title rotation
  useEffect(() => {
    const interval = setInterval(() => {
      gsap.to(secondLineRef.current, {
        x: 40, opacity: 0, duration: 0.5, ease: "power2.in",
        onComplete: () => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          gsap.fromTo(secondLineRef.current,
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
          );
        }
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // PUSH-UP EFFECT: Move the inner container UP as each message is added
  useEffect(() => {
    if (!innerChatRef.current) return;
    const inner = innerChatRef.current;
    const msgs = Array.from(inner.children) as HTMLElement[];

    // Hide all messages initially
    gsap.set(msgs, { opacity: 0, y: 20 });
    // Start the inner container pushed down so message 1 appears at bottom
    gsap.set(inner, { y: MSG_HEIGHT * (msgs.length - 1) });

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5, delay: 1 });

    // Step 1: Just show first message (already at bottom)
    tl.to(msgs[0], { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
      .to({}, { duration: 2.0 });

    // Step 2: Push container UP + Show message 2 SIMULTANEOUSLY
    tl.add("step2");
    tl.to(inner, { y: `-=${MSG_HEIGHT}`, duration: 0.85, ease: "power3.inOut" }, "step2");
    tl.to(msgs[1], { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "step2");
    tl.to({}, { duration: 2.0 });

    // Step 3: Push container UP + Show message 3 + Hide message 1 SIMULTANEOUSLY
    tl.add("step3");
    tl.to(inner, { y: `-=${MSG_HEIGHT}`, duration: 0.85, ease: "power3.inOut" }, "step3");
    tl.to(msgs[2], { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "step3");
    tl.to(msgs[0], { opacity: 0, y: -40, duration: 0.7, ease: "power2.inOut" }, "step3");
    tl.to({}, { duration: 3.0 });

    // Exit phase
    tl.to([msgs[1], msgs[2]], { opacity: 0, y: -30, duration: 0.8, ease: "power3.in" });

    // Reset
    tl.call(() => {
      gsap.set(msgs, { opacity: 0, y: 20 });
      gsap.set(inner, { opacity: 1, y: MSG_HEIGHT * (msgs.length - 1) });
    });

    // Floating arrow animation
    gsap.to(arrowRef.current, {
      y: 10,
      opacity: 0.6,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    return () => { 
      tl.kill(); 
    };
  }, []);

  // Set video playback rate to 2.0x
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2.0;
    }
  }, []);



  return (
    <section className="hero-section" ref={sectionRef}>
      <div className="hero-glass-background" />
      
      <div className="container hero-container">

        {/* Title Block - DESKTOP ONLY */}
        <div className="hero-title-wrapper desktop-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 20px' }}>
          <div className="static-line-container" style={{ margin: 0, padding: 0, transform: 'translateX(-45px)' }}>
            <h1 className="line-one" style={{ fontSize: 'clamp(2.5rem, 7.5vw, 108px)', whiteSpace: 'nowrap', lineHeight: '1.1', margin: 0 }}>
              Empresário, pare de perder
            </h1>
          </div>
          <div className="animated-line-container" style={{ margin: '1px 0 0 0', padding: 0, transform: 'translateX(45px)' }}>
            <div className="line-two" style={{ fontSize: 'clamp(2.5rem, 7.5vw, 108px)', whiteSpace: 'nowrap', lineHeight: '1.1', margin: 0 }}>
              <span className="static-text">leads, </span>
              <span className="highlight-text">clientes e dinheiro!</span>
            </div>
          </div>
        </div>

        {/* Title Block - MOBILE ONLY */}
        <div className="hero-title-wrapper mobile-title" style={{ textAlign: 'center', padding: '0 5px', marginBottom: '20px' }}>
          <h1 style={{ fontSize: 'clamp(2.4rem, 8.5vw, 3.8rem)', lineHeight: '1.2', color: 'var(--text-color)', margin: 0, fontWeight: 400, letterSpacing: '-0.02em' }}>
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Empresário, pare</span>
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>de perder leads,</span>
            <span className="highlight-text" style={{ display: 'block', whiteSpace: 'nowrap' }}>clientes e dinheiro!</span>
          </h1>
        </div>

        {/* Content Row */}
        <div className="hero-content">

          {/* LEFT: Chat Push-Up */}
          <div className="hero-chat-viewport">
            <div className="hero-scroll-video-layer">
              <video
                ref={videoRef}
                className="hero-scroll-video"
                src={HERO_VIDEO_URL}
                muted
                playsInline
                preload="auto"
                autoPlay
              />
            </div>

            <div className="hero-chat-inner hero-chat-inner--hidden" ref={innerChatRef} aria-hidden="true">
              {MESSAGES.map((msg, i) => (
                <div key={i} className={`floating-msg ${msg.type === 'user' ? 'user-message' : 'bot-message'}`}>
                  <p>{msg.text}</p>
                  <div className="msg-meta">
                    <span className="msg-time">{msg.time}</span>
                    {msg.type === 'user' && (
                      <span className="msg-status-checks"><CheckCheck size={13} /></span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Copy & CTA */}
          <div className="hero-copy">
            <p className="hero-description">
              Automatize seu atendimento e vendas com uma IA humanizada.
            </p>
            <div className="hero-actions">
              <a href="https://wa.me/5511964435210?text=Ol%C3%A1!%20Gostaria%20de%20testar%20minha%20IA%20de%20gra%C3%A7a." target="_blank" rel="noopener noreferrer" className="btn-primary utmify-checkout">Quero testar minha IA de atendimento de graça</a>
            </div>
            <p className="hero-description" style={{ marginTop: '16px', fontWeight: 'bold' }}>
              30 dias grátis para testar!
            </p>
          </div>

        </div> {/* closes hero-content */}
      </div> {/* closes hero-container */}

      {/* Floating Scroll Indicator - Moved outside container for fixed positioning */}
      <div className="scroll-indicator" ref={arrowRef}>
        <ChevronDown size={32} strokeWidth={1.5} />
      </div>
    </section>
  );
}
