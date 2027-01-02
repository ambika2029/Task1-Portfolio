import './Footer.css';

function Footer() {
  return (
    <footer className="footer-section">

      <h2>Ambika<span>.</span></h2>

      <p>Learn Today, Create Tomorrow.</p>

      <div className="footer-menu">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="footer-divider"></div>

      <p className="footer-copy">
        © 2026 Ambika Pandey. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;
