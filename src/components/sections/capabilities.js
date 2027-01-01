import React from 'react';

const groups = [
  { number: '01', name: 'Frontend engineering', tags: ['TypeScript', 'React', 'Angular', 'Next.js', 'Redux Toolkit'] },
  { number: '02', name: 'Backend & APIs', tags: ['Node.js', 'NestJS', 'Express', 'REST', 'gRPC', 'JWT / RBAC'] },
  { number: '03', name: 'Data systems', tags: ['PostgreSQL', 'SQL', 'Redis', 'RabbitMQ', 'TypeORM'] },
  { number: '04', name: 'Cloud & infrastructure', tags: ['AWS', 'Docker', 'Linux', 'CI/CD'] },
  { number: '05', name: 'Quality & delivery', tags: ['GitHub Actions', 'Jenkins', 'Jest', 'Supertest', 'OpenAPI'] },
  { number: '06', name: 'Production reliability', tags: ['CloudWatch', 'CloudTrail', 'X-Ray', 'Incident response', 'Monitoring'] },
];

const Capabilities = () => (
  <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-heading">
    <div className="capabilities-intro">
      <p className="section-kicker">06 / SYSTEMS & TECHNOLOGIES</p>
      <h2 id="capabilities-heading">Built across <em>the stack.</em></h2>
      <p>Tool choices change. The goal stays the same: clear interfaces, trusted services,
        well-understood data, and dependable delivery.</p>
    </div>
    <div className="capabilities-map">
      {groups.map(group => (
        <article className="capability" key={group.number}>
          <span className="capability-id">{group.number} / CAPABILITY</span>
          <h3>{group.name}</h3>
          <ul>{group.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
);
export default Capabilities;
