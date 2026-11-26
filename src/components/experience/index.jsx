import experienceData from "./experience-data";

function Bullets({ lines, className = "mt-1" }) {
  return (
    <ul className={`${className} list-disc space-y-0.5 pl-5 text-[10pt] leading-snug`}>
      {lines.map((line) => (
        <li key={line} className="break-inside-avoid">
          {line}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ name, subtitle, stack, bullets }) {
  return (
    <div className="break-inside-avoid border-l-4 border-lime-700 pl-3">
      <h4 className="text-[11pt] font-bold leading-snug text-lime-800">
        {name}
        {subtitle && (
          <span className="font-normal text-gray-700"> — {subtitle}</span>
        )}
      </h4>
      <div className="mt-1 flex flex-wrap gap-1">
        {stack.map((s) => (
          <span
            key={s}
            className="rounded bg-lime-50 px-1.5 py-px text-[8.5pt] font-medium text-lime-800 ring-1 ring-lime-200"
          >
            {s}
          </span>
        ))}
      </div>
      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[10pt] leading-snug text-gray-800">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <div className="space-y-4">
      {experienceData.map((item) => (
        <div key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 break-after-avoid">
            <h3 className="text-[11pt] font-bold">{item.title}</h3>
            <span className="text-[10pt] text-gray-600">{item.date}</span>
          </div>
          <p className="text-[10pt] italic">{item.company}</p>
          {item.responsibilities && <Bullets lines={item.responsibilities} />}
          {item.projects && (
            <>
              <p className="mt-2 mb-2 text-[10pt] font-semibold uppercase tracking-wide text-gray-600 break-after-avoid">
                Key Projects
              </p>
              <div className="space-y-3">
                {item.projects.map((project) => (
                  <ProjectCard key={project.name} {...project} />
                ))}
              </div>
            </>
          )}
          {item.closing && <Bullets lines={item.closing} className="mt-3" />}
        </div>
      ))}
    </div>
  );
}

export default Experience;
