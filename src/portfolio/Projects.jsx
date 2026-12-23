
const Projects=()=> {

  const projects = [
    {
      title: "InterviewPrepBot",
      description:
        "An Android application designed to help users prepare for interviews with AI-powered assistance.",
      technologies: ["Java", "Firebase", "Gemini API", "Android"],
      github: "https://github.com/chanbatcha"
    },

    {
      title: "Personal Expense Tracker",
      description:
        "A Java application to manage daily expenses, track spending and organize transactions.",
      technologies: ["Java", "OOP", "File Handling"],
      github: "https://github.com/chanbatcha"
    },

    {
      title: "E-commerce Backend",
      description:
        "A backend application for managing products, customers and shopping operations.",
      technologies: ["Java", "Hibernate", "SQL"],
      github: "https://github.com/chanbatcha"
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="projects-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-list">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View GitHub →
            </a>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
