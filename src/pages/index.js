import React from 'react';
import PropTypes from 'prop-types';
import { Layout, Hero, Impact, About, Jobs, Featured, Projects, Contact } from '@components';
import EngineeringScene from '../components/sections/engineering';

const IndexPage = ({ location }) => (
  <Layout location={location}>
    <main className="fillHeight cinematic-main">
      <Hero />
      <EngineeringScene />
      <Featured />
      <Impact />
      <Jobs />
      <About />
      <Projects />
      <Contact />
    </main>
  </Layout>
);

IndexPage.propTypes = { location: PropTypes.object.isRequired };
export default IndexPage;
