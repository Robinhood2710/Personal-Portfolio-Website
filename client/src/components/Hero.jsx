import profile from "../assets/profile.jpg.jpeg";

function Hero() {
  return (
    <section className="hero">
      <img src={profile} alt="Anand Sahu" className="profile-img" />

      <h1>Anand Sahu</h1>
      <h2>Full Stack Developer</h2>

      <p>
        B.Tech CSE Student | React Developer | AI/ML Enthusiast
      </p>

      <a
        href="/resume.pdf"
        download
        className="resume-btn"
      >
        Download Resume
      </a>
 <div className="social-links">
        <a href="https://github.com/Robinhood2710" target="_blank">
          GitHub
        </a>

        <a href="https://linkedin.com/in/anand-sahu-48349b321" target="_blank">
          LinkedIn
        </a>
      </div>


    </section>
  );
}

export default Hero;