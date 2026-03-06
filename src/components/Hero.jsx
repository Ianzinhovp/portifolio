import { useEffect, useRef } from 'react';
import './Hero.css';
import heroPhoto from '../assets/Ian-Hero.jpeg';

const Hero = () => {
  const titleRef = useRef(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s ease, transform 0.9s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
  }, [])

  return (
    <section className="hero" id="hero">
      {/* Noise grain overlay */}
      <div className="hero-grain" />

      {/* Glow orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="hero-inner">
        {/* LEFT COLUMN */}
        <div className="hero-content" ref={titleRef}>
          <div className="hero-badge">
            <span className="badge-dot" />
            Disponível para projetos
          </div>

          <h1 className="hero-name">
            <span className="name-line">Ian</span>
            <span className="name-line accent">Filipe</span>
            <span className="name-line thin">— Portfolio</span>
          </h1>

          <p className="hero-description">
            Futuro Advogado · Desenvolvedor Front-end · Músico
          </p>

          <p className="hero-bio">
            17 anos, apaixonado por Direito, tecnologia e criatividade.
            Atleta de vôlei, gamer, cristão e construtor de interfaces que impactam.
          </p>

          <div className="hero-actions">
            <a href="#projetos" className="btn-primary">
              Ver Projetos
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#contato" className="btn-ghost">Falar comigo</a>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">17</span>
              <span className="stat-label">Anos</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">∞</span>
              <span className="stat-label">Curiosidade</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">3+</span>
              <span className="stat-label">Projetos</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — FOTO */}
        <div className="hero-photo-wrap">
          <div className="photo-frame">
            
            {/* Substitua o src pela sua foto: src={heroPhoto} */}
            <div className="photo-placeholder">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <img src={heroPhoto} alt="Ian Filipe" className="hero-img" />

            </div>
          </div>
          <div className="photo-glow" />

          {/* Floating tag */}
          <div className="float-tag tag-1">
            <span>⚖️</span> Futuro Advogado
          </div>
          <div className="float-tag tag-2">
            <span>🏐</span> Atleta
          </div>
          <div className="float-tag tag-3">
            <span>🎸</span> Músico
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}

export default Hero