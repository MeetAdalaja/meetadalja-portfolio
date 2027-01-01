import React, { useEffect, useRef, useState } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const ProjectArtwork = ({ image, staticCover, title }) => {
  const [unavailable, setUnavailable] = useState(false);
  if (image) return <GatsbyImage image={image} alt={title} className="feature-image" />;
  if (staticCover && !unavailable) {
    return <img src={staticCover} alt={title} loading="lazy" className="feature-image"
      onError={() => setUnavailable(true)} />;
  }
  return (
    <div className="feature-placeholder">
      <span className="feature-placeholder-label">SYSTEM / SELECTED ENGINEERING WORK</span>
      <span className="feature-placeholder-title">{title}</span>
      <span className="feature-placeholder-symbol" aria-hidden="true">↗</span>
    </div>
  );
};

const Featured = () => {
  const data = useStaticQuery(graphql`
    {
      featured: allMarkdownRemark(
        filter: {
          fileAbsolutePath: { regex: "/content/featured/" }
          frontmatter: { showFeatured: { ne: false } }
        }
        sort: { fields: [frontmatter___order], order: ASC }
      ) {
        edges {
          node {
            frontmatter {
              title
              cover {
                childImageSharp {
                  gatsbyImageData(width: 700, placeholder: BLURRED, formats: [AUTO, WEBP, AVIF])
                }
              }
              tech
              github
              external
              preview
              staticCover
            }
            html
          }
        }
      }
    }
  `);


  const reducedMotion = usePrefersReducedMotion();
  const listRef = useRef(null);
  useEffect(() => {
    if (reducedMotion || !listRef.current || typeof IntersectionObserver === 'undefined') return undefined;
    const root = listRef.current;
    const cards = Array.from(root.querySelectorAll('.feature-card'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px 50px 0px' });
    cards.forEach(card => observer.observe(card));
    root.classList.add('can-reveal');
    return () => observer.disconnect();
  }, [reducedMotion]);

  const projects = data.featured.edges.filter(({ node }) => node);
  return (
    <section className="featured-section" id="projects" aria-labelledby="featured-heading">
      <div className="featured-intro">
        <p className="section-kicker">03 / SELECTED ENGINEERING WORK</p>
        <h2 id="featured-heading">Built to work.<span>Designed to last.</span></h2>
        <p>From usable products to secure platform services, these are systems that connect
          engineering decisions to real experiences.</p>
      </div>
      <div className="featured-list" ref={listRef}>
        {projects.map(({ node }, index) => {
          const { frontmatter, html } = node;
          const { title, cover, staticCover, tech, github, external, preview } = frontmatter;
          const primaryLink = external || preview || github;
          const image = cover ? getImage(cover) : null;
          const number = String(index + 1).padStart(2, '0');
          return (
            <article className={'feature-card' + (index % 2 ? ' is-reversed' : '')} key={title}>
              <div className="feature-art-wrap">
                <a className="feature-art" href={primaryLink} aria-label={'Explore ' + title}
                  onPointerMove={event => {
                    if (reducedMotion || event.pointerType === 'touch') return;
                    const box = event.currentTarget.getBoundingClientRect();
                    event.currentTarget.style.setProperty('--spot-x', ((event.clientX - box.left) / box.width * 100).toFixed(1) + '%');
                    event.currentTarget.style.setProperty('--spot-y', ((event.clientY - box.top) / box.height * 100).toFixed(1) + '%');
                  }}>
                  <ProjectArtwork image={image} staticCover={staticCover} title={title}/>
                  <span className="feature-image-glow" aria-hidden="true"/>
                </a>
                <span className="feature-media-index" aria-hidden="true">{number} / {String(projects.length).padStart(2, '0')}</span>
              </div>
              <div className="feature-copy">
                <span className="feature-kicker">SELECTED SYSTEM / {number}</span>
                <h3><a href={primaryLink}>{title}</a></h3>
                <div className="feature-rule"/>
                <div className="feature-description" dangerouslySetInnerHTML={{ __html: html }}/>
                <ul className="feature-tech">{(tech || []).map(item => <li key={item}>{item}</li>)}</ul>
                <div className="feature-actions">
                  {primaryLink && <a className="feature-action-main" href={primaryLink}>
                    {external ? 'View live project' : 'Explore project'} <span aria-hidden="true">↗</span>
                  </a>}
                  {github && <a className="feature-action-source" href={github} aria-label={'View ' + title + ' source on GitHub'}>
                    <Icon name="GitHub"/><span>Source code</span>
                  </a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
export default Featured;
