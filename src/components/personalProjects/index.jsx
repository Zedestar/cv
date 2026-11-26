import personalProjectData from "./personal-project-data";

function PersonalProjects() {
  return (
    <div className="space-y-2">
      {personalProjectData.map((project) => (
        <div key={project.projectName} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-[11pt] font-bold">
              {project.projectName}
              <span className="font-normal text-gray-600">
                {" "}
                · {project.platform}
              </span>
            </h3>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10pt] text-blue-700 underline"
              >
                {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            )}
          </div>
          <ul className="mt-0.5 list-disc pl-5 text-[10pt] leading-snug">
            {project.description.map((desc) => (
              <li key={desc}>{desc}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default PersonalProjects;
