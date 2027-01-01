import React, { useRef } from 'react';
import { usePrefersReducedMotion } from '@hooks';

const highlights = [
  ['4+', 'Years building software'],
  ['12', 'Provisioning workflow stages'],
  ['5', 'RBAC permission levels'],
  ['50+', 'Additional monthly orders'],
];

const Hero = () => {
  const sceneRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const moveScene = event => {
    if (reducedMotion || event.pointerType === 'touch' || !sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    sceneRef.current.style.setProperty('--pointer-x', (x * 14).toFixed(1) + 'px');
    sceneRef.current.style.setProperty('--pointer-y', (y * 12).toFixed(1) + 'px');
  };

  const resetScene = () => {
    if (sceneRef.current) {
      sceneRef.current.style.setProperty('--pointer-x', '0px');
      sceneRef.current.style.setProperty('--pointer-y', '0px');
    }
  };

  return (
    <section className="cinematic-hero" aria-labelledby="hero-heading" ref={sceneRef}
      onPointerMove={moveScene} onPointerLeave={resetScene}>
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="hero-technical-grid" aria-hidden="true" />
      <div className="hero-container">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span className="status-point" /> MEET ADALAJA / SOFTWARE ENGINEER</p>
          <p className="hero-pretitle">Engineering systems, revealed.</p>
          <h1 id="hero-heading" className="hero-display">
            <span>From interface</span>
            <span className="hero-display-emphasis">to infrastructure<span className="hero-period">.</span></span>
          </h1>
          <p className="hero-description">
            I design and build digital products, scalable APIs, and dependable systems — connecting
            thoughtful user experiences with the engineering behind them.
          </p>
          <div className="hero-actions">
            <a className="cinematic-button cinematic-button-primary" href="#projects">Explore engineering work <span aria-hidden="true">↗</span></a>
            <a className="cinematic-button cinematic-button-outline" href="/resume.pdf" target="_blank" rel="noopener noreferrer">View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-highlights" aria-label="Selected engineering achievements">
            {highlights.map(([value, label]) => (
              <div className="hero-highlight" key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <div className="hero-stage-orbit outer" /><div className="hero-stage-orbit inner" />
          <div className="hero-stage-core">
            <div className="core-topline"><span>ARCHITECTURE / LIVE SYSTEM</span><span>● CONNECTED</span></div>
            <div className="core-title">One product.<span>Many layers.</span></div>
            <div className="core-screen">
              <span className="screen-caption">SYSTEM OVERVIEW</span>
              <div className="screen-diagram">
                <span className="screen-visual"/><span className="screen-wire"/>
                <span className="screen-visual is-smaller"/><span className="screen-wire"/>
                <span className="screen-visual is-database"/>
              </div>
              <div className="screen-readouts"><span>UI / API / DATA</span><span>PRODUCTION SYSTEMS</span></div>
            </div>
          </div>
          <div className="hero-module hero-module-ui"><span>01 / INTERFACE</span><strong>React / Angular</strong></div>
          <div className="hero-module hero-module-api"><span>02 / API</span><strong>REST / gRPC</strong></div>
          <div className="hero-module hero-module-ops"><span>03 / DELIVERY</span><strong>AWS / CI/CD</strong></div>
          <span className="hero-axis x"/><span className="hero-axis y"/>
        </div>
      </div>
      <div className="hero-scroll-cue"><span>SCROLL TO DECONSTRUCT</span><span className="scroll-cue-line"/></div>
      <p className="hero-corner-note" aria-hidden="true">01 / ENGINEERING LABORATORY</p>
    </section>
  );
};

export default Hero;
