import personalProjectData from "./personal-project-data";

function PersonalProjects() {
  return (
    <div>
      {personalProjectData.map((project) => (
        <div key={project.projectName}>
          <h3>{project.projectName}</h3>
          <p>Backend: {project.backend}</p>
          <ul>
            {project.description.map((desc, index) => (
              <li key={index}>{desc}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default PersonalProjects;
