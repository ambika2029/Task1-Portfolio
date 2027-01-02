
import './Home.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import profile from "./image/photo.jpeg";

function Home() {

  const word = "Frontend Developer";
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      setText(word.substring(0, index + 1));
      index++;

      if (index === word.length) {
        clearInterval(timer);
      }
    }, 120);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="home-section" id="home">

      <div className="home-content">

        <p className="welcome-text">
          Welcome to my portfolio
        </p>

        <h1>
          Hello, I'm <span>Ambika Pandey</span>
        </h1>

        <h2 className="typing-heading">
          {text}<span className="typing-cursor">|</span>
        </h2>

        <p className="home-description">
          I am a BCA final-year student passionate about web development.
          I enjoy creating beautiful, responsive and user-friendly websites
          using modern web technologies.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="home-image">

        <div className="image-circle">
          <img
            src={profile}
            alt="Ambika Pandey"
          />
        </div>

        <div className="image-label">
          Creative Developer
        </div>

      </div>

    </section>
  );
}

export default Home;
