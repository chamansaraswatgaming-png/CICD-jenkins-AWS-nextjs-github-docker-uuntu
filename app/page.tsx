const skills = ["Next.js", "React", "TypeScript", "Jenkins", "Docker", "AWS"];
const projects = [
  { number: "01", name: "CI/CD Pipeline", detail: "Automated build and deployment using Jenkins." },
  { number: "02", name: "Cloud Hosting", detail: "Static website hosted on an AWS EC2 server." },
  { number: "03", name: "Infrastructure", detail: "A simple, repeatable deployment workflow." }
];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#">CHAMAN<span>.</span></a>
        <div className="navLinks">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a>
        </div>
        <a className="navButton" href="mailto:hello@example.com">Contact</a>
      </nav>

      <section className="hero container">
        <div className="eyebrow"><span className="dot" /> JENKINS BUILD READY</div>
        <h1>Build small.<br /><span>Deploy smart.</span></h1>
        <p className="heroText">A lightweight Next.js website made for a clean and reliable Jenkins CI/CD deployment on AWS.</p>
        <div className="heroActions">
          <a className="primaryButton" href="#projects">Explore projects <span>↗</span></a>
          <a className="textButton" href="#about">Learn more</a>
        </div>
        <div className="heroMeta">
          <div><strong>01</strong><span>Static export</span></div>
          <div><strong>02</strong><span>No database</span></div>
          <div><strong>03</strong><span>Nginx ready</span></div>
        </div>
      </section>

      <section className="section container" id="about">
        <div className="sectionLabel">01 / ABOUT</div>
        <div className="aboutContent">
          <h2>Simple by design.<br /><span>Ready for production.</span></h2>
          <p>This starter app keeps the stack intentionally small. Next.js generates static HTML, CSS and JavaScript files during the build. Nginx can serve those files directly without keeping a Node.js application process running.</p>
        </div>
      </section>

      <section className="section container" id="skills">
        <div className="sectionLabel">02 / TOOLKIT</div>
        <h2 className="sectionTitle">The essentials.</h2>
        <div className="skills">{skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div>
      </section>

      <section className="section container" id="projects">
        <div className="sectionLabel">03 / SELECTED WORK</div>
        <h2 className="sectionTitle">Small steps. Real deployments.</h2>
        <div className="projectList">
          {projects.map(project => (
            <article className="project" key={project.number}>
              <span className="projectNumber">{project.number}</span>
              <div><h3>{project.name}</h3><p>{project.detail}</p></div>
              <span className="projectArrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer container" id="contact">
        <div><a className="brand" href="#">CHAMAN<span>.</span></a><p>Built with Next.js. Shipped with Jenkins.</p></div>
        <a href="mailto:hello@example.com">Let&apos;s connect ↗</a>
      </footer>
    </main>
  );
}
