import './Skills.css';
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaPython
} from 'react-icons/fa';

function Skills() {
  const skills = [
    {
      icon: <FaHtml5 />,
      name: 'HTML',
      description: 'Structure of web pages'
    },
    {
      icon: <FaCss3Alt />,
      name: 'CSS',
      description: 'Styling and designing websites'
    },
    {
      icon: <FaBootstrap />,
      name: 'Bootstrap',
      description: 'Responsive website design'
    },
    {
      icon: <FaJs />,
      name: 'JavaScript',
      description: 'Making websites interactive'
    },
    {
      icon: <FaReact />,
      name: 'React JS',
      description: 'Building user interfaces'
    },
    {
      icon: <FaPython />,
      name: 'Python',
      description: 'Basic programming knowledge'
    }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">
        <h2>My <span style={{color:'#A66B45'}}>Skills</span></h2>
        <p>Technologies and tools I am learning and working with.</p>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
