import personalProjectData from "./personal-project-data";

function PersonalProjects() {
  return (
    <div>
      {personalProjectData.map((project) => (
        <div key={project.projectName}>
          <h3 className="text-lg font-bold">{project.projectName}</h3>
          <p>Frontend: {project.frontend}</p>
          <p>Backend: {project.backend}</p>
          <p>Platform: {project.platform}</p>
          <ul className="list-disc italic font-extralight pl-6">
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
