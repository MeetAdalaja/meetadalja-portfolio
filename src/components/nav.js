import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import { navLinks } from '@config';
import { Menu } from '@components';
import { IconLogo, IconHex } from '@components/icons';

const Nav = ({ isHome }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const ids = ['systems', 'projects', 'impact', 'jobs', 'about', 'contact'];
    const elements = ids.map(id => document.getElementById(id)).filter(Boolean);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(
      entries => {
        const visible = entries.filter(entry => entry.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0, 0.1, 0.2] }
    );
    if (observer) elements.forEach(element => observer.observe(element));
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
    };
  }, [isHome]);

  return (
    <header className={'cinematic-nav' + (scrolled ? ' is-scrolled' : '')}>
      <nav className="cinematic-nav-inner" aria-label="Primary navigation">
        <Link className="cinematic-logo" to="/" aria-label="Meet Adalaja — home">
          <span className="cinematic-logo-hex"><IconHex /></span>
          <span className="cinematic-logo-mark"><IconLogo /></span>
          <span className="cinematic-logo-name">MEET <i>/</i> ADALAJA</span>
        </Link>
        <div className="cinematic-links">
          {navLinks.map(({ name, url }, index) => {
            const id = url.split('#')[1];
            return (
              <a key={name} href={isHome ? '#' + id : url}
                aria-current={activeSection === id ? 'location' : undefined}
                className={activeSection === id ? 'is-active' : ''}>
                <span className="nav-index">{String(index + 1).padStart(2, '0')}</span>{name}
              </a>
            );
          })}
        </div>
        <div className="cinematic-nav-actions">
          <a className="nav-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">Résumé ↗</a>
          <Menu />
        </div>
      </nav>
    </header>
  );
};

Nav.propTypes = { isHome: PropTypes.bool };
export default Nav;
