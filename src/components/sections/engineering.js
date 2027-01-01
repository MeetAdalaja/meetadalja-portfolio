import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@hooks';

const layers = [
  ['Product interface', 'React · Angular · Next.js'],
  ['Application state', 'TypeScript · Client logic'],
  ['Access and APIs', 'REST · gRPC · JWT / RBAC'],
  ['Backend services', 'Node.js · NestJS · Express'],
  ['Event messaging', 'RabbitMQ · Workers'],
  ['Persistence and cache', 'PostgreSQL · Redis'],
  ['Production reliability', 'AWS · Docker · CI/CD'],
];
const positions = [[-172, -218], [174, -185], [-172, -99], [174, -62], [-172, 26], [174, 82], [0, 190]];

const EngineeringScene = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !stageRef.current) return undefined;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const nodes = Array.from(stage.querySelectorAll('[data-system-layer]'));
    let requested = false;
    const update = () => {
      requested = false;
      if (!section.isConnected || window.innerWidth < 960) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const eased = progress * progress * (3 - 2 * progress);
      const scale = Math.min(1, stage.clientWidth / 650);
      section.style.setProperty('--scene-progress', String(eased));
      nodes.forEach((node, index) => {
        const startX = (index - 3) * 7;
        const startY = (index - 3) * -5;
        const x = startX + (positions[index][0] - startX) * eased * scale;
        const y = startY + (positions[index][1] - startY) * eased * scale;
        const z = (7 - index) * (1 - eased) * 12;
        node.style.transform = 'translate3d(calc(-50% + ' + x.toFixed(1) +
          'px), calc(-50% + ' + y.toFixed(1) + 'px), ' + z.toFixed(1) +
          'px) rotateX(' + (9 - eased * 9).toFixed(1) + 'deg)';
      });
    };
    const schedule = () => {
      if (!requested) {
        requested = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  return (
    <section className="engineering-scene" id="systems" ref={sectionRef} aria-labelledby="systems-heading">
      <div className="engineering-sticky">
        <div className="engineering-copy">
          <p className="scene-kicker">02 / BEHIND THE INTERFACE</p>
          <h2 id="systems-heading">The interface is <em>only the beginning.</em></h2>
          <p>Every interaction rests on decisions about API boundaries, authorization, data movement,
             deployment, and resilience. This is how I think about systems.</p>
          <div className="engineering-disciplines">
            <div><span>01</span><strong>Product interfaces</strong><small>Usable and responsive frontend experiences</small></div>
            <div><span>02</span><strong>Platform APIs</strong><small>Secure services, contracts, and data models</small></div>
            <div><span>03</span><strong>Production systems</strong><small>Observability, delivery, and reliability</small></div>
          </div>
          <div className="scene-progress"><span>ASSEMBLED</span><div className="scene-progress-rail"><span/></div><span>REVEALED</span></div>
          <a className="scene-next" href="#projects">Explore selected work <span aria-hidden="true">↗</span></a>
        </div>
        <div className="engineering-visual" aria-label="Layers of a web application from user interface to production systems">
          <div className="engineering-stage" ref={stageRef}>
            <div className="engineering-stage-grid" aria-hidden="true"/><div className="system-centerline" aria-hidden="true"/>
            {layers.map(([title, tools], index) => (
              <div className="system-node" data-system-layer key={title}>
                <span className="system-index">{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{title}</strong><span>{tools}</span></div>
                <span className="system-node-signal" aria-hidden="true"/>
              </div>
            ))}
          </div>
          <p className="engineering-visual-caption">A LAYERED APPLICATION ARCHITECTURE / SCROLL TO EXPLORE</p>
        </div>
      </div>
    </section>
  );
};

export default EngineeringScene;
