"use client";

import React from 'react';
import './WorkflowSteps.css';

const WorkflowSteps: React.FC = () => {
  return (
    <section className="workflow-section" id="processo">
      <div className="workflow-container">
        
        {/* Title */}
        <div className="workflow-title-wrapper">
          <h2 style={{ fontSize: 'clamp(2.2rem, 8vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, color: 'var(--text-color)', margin: 0 }}>
            O que nossa IA <br className="mobile-break" /> de atendimento <br className="mobile-break" /> <span style={{ color: 'var(--accent-color)' }}>fará por você</span>
          </h2>
        </div>

        <div className="workflow-content-split">
          {/* Left Column: Image */}
          <div className="workflow-left-col">
            <img 
              src="https://zqbteazpirbktxbmhzog.supabase.co/storage/v1/object/public/Mya%20-%20Sai/ATENDIMENTO%20PERSONALIZADO%20(1)%20(1).png" 
              alt="Mya AI Assistant Capabilities" 
              className="workflow-main-image"
            />
          </div>

          {/* Right Column: Dark Text Block */}
          <div className="workflow-right-col">
            <div className="workflow-dark-box">
              <div className="workflow-item">
                <h3>Atendimento de leads 24/7</h3>
                <p>Responde de forma humanizada às perguntas feitas pelos clientes, qualifica os leads e agenda visitação.</p>
              </div>
              
              <div className="workflow-divider"></div>
              
              <div className="workflow-item">
                <h3>Gestão de relacionamento</h3>
                <p>Resgata clientes inativos e atua enviando novidades e lembrando de compromissos ou visitas agendadas.</p>
              </div>
              
              <div className="workflow-divider"></div>
              
              <div className="workflow-item">
                <h3>Prospecção ativa</h3>
                <p>Convida base de leads via WhatsApp para conhecerem seu negócio e seus diferenciais.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="workflow-cta">
          <a 
            href="https://wa.me/5511964435210?text=Ol%C3%A1!%20Gostaria%20de%20testar%20a%20Mya%20gratuitamente." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="cta-button utmify-checkout btn-mobile-hero"
            style={{ textDecoration: 'none' }}
          >
            Quero testar minha IA de atendimento de graça
          </a>
        </div>

      </div>
    </section>
  );
};

export default WorkflowSteps;
