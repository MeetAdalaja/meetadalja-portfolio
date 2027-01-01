import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { ThemeProvider } from 'styled-components';
import { Head, Nav, Social, Email, Footer } from '@components';
import { GlobalStyle, theme } from '@styles';
import '../styles/cinematic.css';

const Layout = ({ children, location }) => {
  const isHome = location.pathname === '/';

  useEffect(() => {
    const links = Array.from(document.querySelectorAll('a[href^="http"]'));
    links.forEach(link => {
      if (link.host !== window.location.host) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) window.requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <Head />
      <div id="root">
        <ThemeProvider theme={theme}>
          <GlobalStyle />
          <a className="skip-to-content" href="#content">Skip to Content</a>
          <div className="cinematic-shell">
            <Nav isHome={isHome} />
            <Social isHome={isHome} />
            <Email isHome={isHome} />
            <div id="content">{children}<Footer /></div>
          </div>
        </ThemeProvider>
      </div>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  location: PropTypes.object.isRequired,
};

export default Layout;
