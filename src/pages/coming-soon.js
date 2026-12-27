import React from 'react';
import PropTypes from 'prop-types';
import { Helmet } from 'react-helmet';
import { Link } from 'gatsby';
import styled from 'styled-components';
import { Layout } from '@components';

const StyledMain = styled.main`
  max-width: 900px;
  min-height: 75vh;
  padding: 140px 0 100px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .eyebrow {
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    margin-bottom: 14px;
  }

  h1 {
    font-size: clamp(42px, 7vw, 72px);
    line-height: 1.08;
    margin-bottom: 22px;
  }

  p {
    max-width: 680px;
    color: var(--light-slate);
    font-size: var(--fz-lg);
    line-height: 1.55;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 36px;
  }

  .button {
    ${({ theme }) => theme.mixins.bigButton};
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-height: 50px;
  }

  @media (max-width: 480px) {
    padding: 120px 0 80px;
  }
`;

const projects = {
  relayhaven: {
    title: 'RelayHaven Social Platform',
    github: 'https://github.com/MeetAdalaja/relayhaven-social-platform',
  },
  clinic: {
    title: 'Clinic Management System',
    github: 'https://github.com/MeetAdalaja/Clinic-Appointment-Waitlist-Management-System.',
  },
  support: {
    title: 'Real-Time Support and Incident Response Platform',
    github: 'https://github.com/MeetAdalaja/real-time-support-platform',
  },
};

const ComingSoonPage = ({ location }) => {
  const params = new URLSearchParams(location.search || '');
  const selected = projects[params.get('project')] || null;

  return (
    <Layout location={location}>
      <Helmet title={selected ? `${selected.title} | Preview` : 'Project Previews'} />
      <StyledMain className="fillHeight">
        <p className="eyebrow">Project preview</p>
        <h1>{selected ? selected.title : 'More to explore.'}</h1>
        <p>
          An interactive web preview is not available here yet. The GitHub repository remains
          available for reviewing the source code, technical architecture, and implementation.
        </p>
        <div className="links">
          {selected && (
            <a href={selected.github} className="button" target="_blank" rel="noopener noreferrer">
              Explore Source Code
            </a>
          )}
          <Link className="button" to="/#projects">
            Back to Projects
          </Link>
        </div>
      </StyledMain>
    </Layout>
  );
};

ComingSoonPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default ComingSoonPage;
