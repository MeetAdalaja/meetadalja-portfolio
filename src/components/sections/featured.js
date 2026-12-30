import React, { useEffect, useRef, useState } from 'react';
import { useStaticQuery, graphql } from 'gatsby';
import { GatsbyImage, getImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import sr from '@utils/sr';
import { srConfig } from '@config';
import { Icon } from '@components/icons';
import { usePrefersReducedMotion } from '@hooks';

const StyledProjectsGrid = styled.ul`
  ${({ theme }) => theme.mixins.resetList};

  a {
    position: relative;
    z-index: 1;
  }
`;

const StyledProject = styled.li`
  position: relative;
  display: grid;
  grid-gap: 10px;
  grid-template-columns: repeat(12, 1fr);
  align-items: center;

  @media (max-width: 768px) {
    ${({ theme }) => theme.mixins.boxShadow};
  }

  &:not(:last-of-type) {
    margin-bottom: 100px;

    @media (max-width: 768px) {
      margin-bottom: 70px;
    }

    @media (max-width: 480px) {
      margin-bottom: 30px;
    }
  }

  &:nth-of-type(odd) {
    .project-content {
      grid-column: 7 / -1;
      text-align: right;

      @media (max-width: 1080px) {
        grid-column: 5 / -1;
      }
      @media (max-width: 768px) {
        grid-column: 1 / -1;
        padding: 40px 40px 30px;
        text-align: left;
      }
      @media (max-width: 480px) {
        padding: 25px 25px 20px;
      }
    }
    .project-tech-list {
      justify-content: flex-end;

      @media (max-width: 768px) {
        justify-content: flex-start;
      }

      li {
        margin: 0 0 5px 20px;

        @media (max-width: 768px) {
          margin: 0 10px 5px 0;
        }
      }
    }
    .project-links {
      justify-content: flex-end;
      margin-left: 0;
      margin-right: -10px;

      @media (max-width: 768px) {
        justify-content: flex-start;
        margin-left: -10px;
        margin-right: 0;
      }
    }
    .project-image {
      grid-column: 1 / 8;

      @media (max-width: 768px) {
        grid-column: 1 / -1;
      }
    }

    .project-placeholder {
      align-items: flex-start;
      text-align: left;
    }
  }

  .project-content {
    position: relative;
    grid-column: 1 / 7;
    grid-row: 1 / -1;

    @media (max-width: 1080px) {
      grid-column: 1 / 9;
    }

    @media (max-width: 768px) {
      display: flex;
      flex-direction: column;
      justify-content: center;
      height: 100%;
      grid-column: 1 / -1;
      padding: 40px 40px 30px;
      z-index: 5;
    }

    @media (max-width: 480px) {
      padding: 30px 25px 20px;
    }
  }

  .project-overline {
    margin: 10px 0;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    font-weight: 400;
  }

  .project-title {
    color: var(--lightest-slate);
    font-size: clamp(24px, 5vw, 28px);

    a {
      z-index: 2;
    }

    @media (min-width: 768px) {
      margin: 0 0 20px;
    }

    @media (max-width: 768px) {
      color: var(--white);

      a {
        position: static;

        &:before {
          content: '';
          display: block;
          position: absolute;
          z-index: 0;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
      }
    }
  }

  .project-description {
    ${({ theme }) => theme.mixins.boxShadow};
    position: relative;
    z-index: 2;
    padding: 25px;
    border: 1px solid rgba(244, 247, 243, 0.1);
    border-radius: var(--border-radius);
    background: linear-gradient(145deg, rgba(103, 183, 255, 0.08), rgba(19, 32, 29, 0.92)),
      var(--light-navy);
    color: var(--light-slate);
    font-size: var(--fz-lg);
    text-align: left;
    line-height: 1.45;

    @media (max-width: 768px) {
      padding: 20px 0;
      background-color: transparent;
      box-shadow: none;

      &:hover {
        box-shadow: none;
      }
    }

    a {
      ${({ theme }) => theme.mixins.inlineLink};
    }

    strong {
      color: var(--white);
      font-weight: normal;
    }
  }

  .project-tech-list {
    display: flex;
    flex-wrap: wrap;
    position: relative;
    z-index: 2;
    margin: 25px 0 10px;
    padding: 0;
    list-style: none;

    li {
      margin: 0 20px 5px 0;
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      white-space: nowrap;
    }

    @media (max-width: 768px) {
      margin: 10px 0;

      li {
        margin: 0 10px 5px 0;
        color: var(--lightest-slate);
      }
    }
  }

  .project-links {
    display: flex;
    align-items: center;
    position: relative;
    margin-top: 10px;
    margin-left: -10px;
    color: var(--lightest-slate);

    a {
      ${({ theme }) => theme.mixins.flexCenter};
      padding: 10px;

      &.external {
        svg {
          width: 22px;
          height: 22px;
          margin-top: -4px;
        }
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }

    .cta {
      ${({ theme }) => theme.mixins.smallButton};
      margin: 10px;
    }
  }

  .project-image {
    ({ theme }) => theme.mixins.boxShadow;
    grid-column: 6 / -1;
    grid-row: 1 / -1;
    position: relative;
    z-index: 1;
    min-height: 330px;
    overflow: hidden;
    border: 1px solid rgba(244, 247, 243, 0.12);
    border-radius: var(--border-radius);
    transition: border-color 300ms ease, box-shadow 300ms ease;

    @media (max-width: 768px) {
      grid-column: 1 / -1;
      height: 100%;
      min-height: 280px;
    }

    a {
      position: relative;
      display: flex;
      align-items: stretch;
      width: 100%;
      height: 100%;
      min-height: inherit;
      overflow: hidden;
      border-radius: inherit;
      background-color: var(--light-navy);
      vertical-align: middle;

      &:before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
        background: linear-gradient(135deg, rgba(53, 240, 189, 0.15), transparent 60%);
        opacity: 0;
        transition: opacity 350ms ease;
      }

      &:focus-visible {
        outline: 2px solid var(--green);
        outline-offset: -2px;
      }
    }

    .img,
    .gatsby-image-wrapper {
      width: 100%;
      height: 100%;
      min-height: inherit;
      border-radius: inherit;
      mix-blend-mode: normal;
      filter: none;
      transform: scale(1);
      transition: transform 420ms ease, filter 350ms ease;
    }

    .static-cover {
      display: block;
      width: 100%;
      height: 100%;
      min-height: inherit;
      object-fit: cover;
      object-position: center center;
    }

    &:hover,
    &:focus-within {
      border-color: rgba(53, 240, 189, 0.42);
      box-shadow: 0 26px 60px -36px var(--navy-shadow), 0 0 0 1px rgba(53, 240, 189, 0.1);

      a:before {
        opacity: 1;
      }

      .img,
      .gatsby-image-wrapper {
        filter: brightness(1.05) saturate(1.08);
      }

      .project-placeholder {
        background: radial-gradient(circle at 85% 15%, rgba(100, 255, 218, 0.22), transparent 55%),
          linear-gradient(150deg, var(--navy), var(--light-navy));
      }
    }

    @media (prefers-reduced-motion: no-preference) and (hover: hover) {
      &:hover .img,
      &:hover .gatsby-image-wrapper,
      &:focus-within .img,
      &:focus-within .gatsby-image-wrapper {
        transform: scale(1.035);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      &,
      a:before,
      .img,
      .gatsby-image-wrapper {
        transition: none;
      }
    }
  }

  .project-placeholder {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 18px;
    width: 100%;
    height: 100%;
    min-height: inherit;
    padding: clamp(28px, 5vw, 60px);
    background: radial-gradient(circle at 85% 15%, rgba(100, 255, 218, 0.15), transparent 55%),
      linear-gradient(150deg, var(--navy), var(--light-navy));
    border: 1px solid rgba(244, 247, 243, 0.12);
    border-radius: var(--border-radius);
    color: var(--white);
    text-align: right;

    .placeholder-kicker {
      color: var(--green);
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      letter-spacing: 0.12em;
    }

    strong {
      max-width: min(260px, 56%);
      font-size: clamp(22px, 2.5vw, 32px);
      line-height: 1.12;
    }

    .placeholder-line {
      width: 68px;
      height: 3px;
      background-color: var(--green);
    }
  }
`;


const ProjectArtwork = ({ image, staticCover, title }) => {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (image) {
    return <GatsbyImage image={image} alt={title} className="img" />;
  }

  if (staticCover && !imageUnavailable) {
    return (
      <img
        src={staticCover}
        alt={title}
        className="img static-cover"
        loading="lazy"
        onError={() => setImageUnavailable(true)}
      />
    );
  }

  return (
    <div className="project-placeholder">
      <span className="placeholder-kicker">SELECTED ENGINEERING WORK</span>
      <strong>{title}</strong>
      <span className="placeholder-line" />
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

  const featuredProjects = data.featured.edges.filter(({ node }) => node);
  const revealTitle = useRef(null);
  const revealProjects = useRef([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealTitle.current, srConfig());
    revealProjects.current.forEach((ref, i) => sr.reveal(ref, srConfig(i * 100)));
  }, []);

  return (
    <section id="projects">
      <h2 className="numbered-heading" ref={revealTitle}>
        Some Things I’ve Built
      </h2>

      <StyledProjectsGrid>
        {featuredProjects &&
          featuredProjects.map(({ node }, i) => {
            const { frontmatter, html } = node;
            const { external, preview, title, tech, github, cover, staticCover } = frontmatter;
            const image = cover ? getImage(cover) : null;
            const primaryLink = external || preview || github;

            return (
              <StyledProject key={i} ref={el => (revealProjects.current[i] = el)}>
                <div className="project-content">
                  <div>
                    <p className="project-overline">Featured Project</p>

                    <h3 className="project-title">
                      <a href={primaryLink}>{title}</a>
                    </h3>

                    <div
                      className="project-description"
                      dangerouslySetInnerHTML={{ __html: html }}
                    />

                    {tech.length && (
                      <ul className="project-tech-list">
                        {tech.map((tech, i) => (
                          <li key={i}>{tech}</li>
                        ))}
                      </ul>
                    )}

                    <div className="project-links">
                      {github && (
                        <a href={github} aria-label="GitHub Link">
                          <Icon name="GitHub" />
                        </a>
                      )}
                      {(external || preview) && (
                        <a
                          href={external || preview}
                          aria-label={external ? 'Open live project' : 'View project preview'}
                          className="external">
                          <Icon name="External" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="project-image">
                  <a href={primaryLink} aria-label={`Explore ${title}`}>
                    <ProjectArtwork image={image} staticCover={staticCover} title={title} />
                  </a>
                </div>
              </StyledProject>
            );
          })}
      </StyledProjectsGrid>
    </section>
  );
};

export default Featured;
