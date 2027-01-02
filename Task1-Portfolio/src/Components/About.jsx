import './About.css';

function About() {
  return (
    <section className="about-section" id="about">

      <div className="section-heading">
        <h2>About <span style={{color:'#A66B45'}}>Me</span></h2>
        <p>Get to know more about me and my journey.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>I'm Ambika Pandey</h3>

          <p>
            I am a BCA final-year student with a strong interest in
            web development. I enjoy learning new technologies and
            building creative websites.
          </p>

          <p>
            I have knowledge of HTML, CSS, Bootstrap, JavaScript
            and Python. Currently, I am learning React JS and
            improving my frontend development skills.
          </p>

          <p>
            My goal is to become a skilled Full Stack Developer
            and create useful web applications.
          </p>

          <a href="#contact" className="primary-btn">Let's Connect</a>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <h3>Education</h3>
            <p>Bachelor of Computer Applications (BCA)</p>
          </div>

          <div className="about-card">
            <h3>Interest</h3>
            <p>Web Development and Programming</p>
          </div>

          <div className="about-card">
            <h3>Goal</h3>
            <p>To become a Full Stack Developer</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default About;
