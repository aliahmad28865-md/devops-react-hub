import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>DevOps Hub</h2>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Courses</li>
          <li>Contact</li>
        </ul>

        <button>Get Started</button>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>
            Learn <span>DevOps</span>
            <br />
            From Zero to Hero
          </h1>

          <p>
            Learn Linux, Git, Docker and Cloud technologies with a simple
            roadmap.
          </p>

          <div className="buttons">
            <button className="primary">Start Learning</button>
            <button className="secondary">View Courses</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800"
            alt="Developer"
          />
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Linux</h3>
          <p>Learn Linux fundamentals.</p>
        </div>

        <div className="card">
          <h3>Git & GitHub</h3>
          <p>Version control and collaboration.</p>
        </div>

        <div className="card">
          <h3>Docker</h3>
          <p>Containerize applications easily.</p>
        </div>
      </section>

      <section className="about">
        <h2>About Me</h2>

        <p>
          I share DevOps learning resources and roadmaps for beginners.
        </p>
      </section>

      <footer>
        <p>© 2026 DevOps Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;