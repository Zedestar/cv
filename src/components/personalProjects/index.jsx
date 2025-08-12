import personalProjectData from "./personal-project-data";

function PersonalProjects() {
  return (
    <div className="space-y-4 ml-2">
      {personalProjectData.map((project) => (
        <div key={project.projectName}>
          <h3 className="text-lg font-bold">{project.projectName}</h3>
          {project.frontend && (
            <p>
              <b className="text-sm">Frontend:</b> {project.frontend}
            </p>
          )}
          {project.backend && (
            <p>
              <b className="text-sm">Backend:</b> {project.backend}
            </p>
          )}
          {project.platform && (
            <p>
              <b className="text-sm">Platform:</b> {project.platform}
            </p>
          )}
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
