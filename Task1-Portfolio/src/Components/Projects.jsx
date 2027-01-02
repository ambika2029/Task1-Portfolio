
import './Projects.css';

import {
    FaCalendarCheck,
    FaUser,
    FaBookOpen,
    FaArrowUpRightFromSquare
} from 'react-icons/fa6';

function Projects() {

    const projects = [
        {
            number: '01',
            icon: <FaCalendarCheck />,
            title: 'EventEase',
            subtitle: 'College Event Management',
            description:
                'A college event registration website where students can register for events and workshops.',
            technologies: 'HTML, CSS, JavaScript'
        },
        {
            number: '02',
            icon: <FaUser />,
            title: 'My Portfolio',
            subtitle: 'Personal Website',
            description:
                'A personal portfolio website to introduce myself and showcase my skills and projects.',
            technologies: 'React JS, CSS'
        },
        {
            number: '03',
            icon: <FaBookOpen />,
            title: 'Learning Hub',
            subtitle: 'Educational Website',
            description:
                'A learning website concept for displaying educational resources and learning materials.',
            technologies: 'HTML, CSS, Bootstrap'
        }
    ];

    return (
        <section className="projects-section" id="projects">

            <div className="projects-heading">
                <span>MY WORK</span>
                <h2>My Projects</h2>
                <p>
                    Here are some projects I have created
                    while learning web development.
                </p>
            </div>

            <div className="projects-container">

                {projects.map((project, index) => (

                    <div className="project-card" key={index}>

                        <div className="project-top">

                            <div className="project-icon">
                                {project.icon}
                            </div>

                            <span className="project-number">
                                {project.number}
                            </span>

                        </div>

                        <h3>{project.title}</h3>

                        <h4>{project.subtitle}</h4>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-bottom">

                            <span className="project-tech">
                                {project.technologies}
                            </span>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Projects;
