import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 1100px;

  .inner {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(300px, 0.9fr);
    gap: 56px;
    align-items: start;

    @media (max-width: 860px) {
      grid-template-columns: 1fr;
    }
  }
`;

const StyledText = styled.div`
  p {
    max-width: 760px;
    color: var(--light-slate);
    line-height: 1.48;
  }

  .focus-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 28px 0;

    @media (max-width: 720px) {
      grid-template-columns: 1fr;
    }
  }

  .focus-card {
    padding: 18px;
    border: 1px solid rgba(244, 247, 243, 0.1);
    border-radius: var(--border-radius);
    background: rgba(19, 32, 29, 0.72);

    span {
      display: block;
      margin-bottom: 8px;
      color: var(--amber);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
    }

    p {
      margin: 0;
      font-size: var(--fz-md);
      line-height: 1.35;
    }
  }

  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(180px, 1fr));
    gap: 10px 18px;
    padding: 0;
    margin: 24px 0 0;
    overflow: hidden;
    list-style: none;

    @media (max-width: 540px) {
      grid-template-columns: 1fr;
    }

    li {
      position: relative;
      padding-left: 22px;
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      line-height: 1.45;

      &:before {
        content: '>';
        position: absolute;
        left: 0;
        color: var(--green);
      }
    }
  }
`;

const StyledPic = styled.div`
  position: sticky;
  top: 120px;

  @media (max-width: 860px) {
    position: relative;
    top: 0;
    max-width: 420px;
  }

  .wrapper {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    border: 1px solid rgba(244, 247, 243, 0.12);
    border-radius: var(--border-radius);
    background-color: var(--light-navy);
    box-shadow: 0 28px 70px -44px var(--navy-shadow);
    transform: translate(0, 0);
    transition: transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease;

    &:after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background: linear-gradient(135deg, rgba(53, 240, 189, 0.16), transparent 62%);
      opacity: 0;
      transition: opacity 350ms ease;
    }

    .img {
      position: relative;
      display: block;
      border-radius: var(--border-radius);
      mix-blend-mode: normal;
      filter: none;
      transform: scale(1);
      transition: transform 420ms ease, filter 350ms ease;
    }

    &:hover,
    &:focus-within {
      border-color: var(--green);
      box-shadow: 5px 5px 0 0 var(--green), 0 34px 76px -40px var(--navy-shadow);

      &:after {
        opacity: 1;
      }

      .img {
        transform: scale(1.025);
        filter: brightness(1.04) saturate(1.07);
      }
    }

    @media (hover: hover) and (prefers-reduced-motion: no-preference) {
      &:hover,
      &:focus-within {
        transform: translate(-4px, -4px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
      transform: none;

      &:after,
      .img {
        transition: none;
      }

      &:hover .img,
      &:focus-within .img {
        transform: none;
      }
    }
  }

  .profile-meta {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 12px;

    @media (max-width: 420px) {
      grid-template-columns: 1fr;
    }

    p {
      margin: 0;
      padding: 16px;
      border: 1px solid rgba(244, 247, 243, 0.1);
      border-radius: var(--border-radius);
      background: rgba(19, 32, 29, 0.72);
      color: var(--light-slate);
      font-size: var(--fz-sm);
      line-height: 1.3;
    }

    span {
      display: block;
      margin-bottom: 6px;
      color: var(--white);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = [
    'TypeScript / JavaScript / SQL',
    'React / Next.js / Angular',
    'Redux Toolkit / RTK Query / Material UI',
    'Node.js / Express / NestJS / GraphQL',
    'REST APIs / RabbitMQ / Microservices',
    'PostgreSQL / MySQL / MongoDB / Redis',
    'TypeORM / Knex.js / Migrations',
    'JWT / RBAC / Swagger / OpenAPI',
    'Jest / Vitest / Supertest / SonarQube',
    'AWS / Docker / CI/CD / GitHub Actions',
    'Jenkins / Azure DevOps / Linux',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <p>
            I am a Full Stack Software Engineer who builds secure web applications and reliable
            backend services. I enjoy solving the architectural and operational challenges that
            emerge beyond the initial release.
          </p>

          <p>
            At LTTS, I work across eight healthcare microservices, improving device workflows,
            PostgreSQL queries, RabbitMQ recovery, and external integrations. My earlier roles span
            SaaS engineering at ThreatLocker, commerce systems and team leadership at Purezza, and
            REST API development at TechAnek.
          </p>

          <div className="focus-grid">
            <div className="focus-card">
              <span>01 / Backend Engineering</span>
              <p>Business logic, REST APIs, validation, and data models built for operational workflows.</p>
            </div>
            <div className="focus-card">
              <span>02 / Service Architecture</span>
              <p>Typed contracts, RBAC, integrations, queues, and maintainable services.</p>
            </div>
            <div className="focus-card">
              <span>03 / Production Reliability</span>
              <p>CI/CD, testing, code reviews, incident response, and dependable releases.</p>
            </div>
          </div>

          <p>Technologies I have been working with recently:</p>

          <ul className="skills-list">
            {skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.png"
              width={620}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Meet Adalaja"
            />
          </div>
          <div className="profile-meta">
            <p>
              <span>Base</span>
              Ontario, Canada
            </p>
            <p>
              <span>Education</span>
              M.Sc. CS, 3.9/4.0 GPA
            </p>
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
