import experienceData from "./experience-data";

function Experience() {
  return (
    <div>
      {experienceData.map((item) => (
        <div>
          <p>{item.title}</p>
          <i>{item.company}</i>
          <i>2024-7 nsbp;</i>
          <ul className="list-disc text-sm space-y-1">
            {item.responsibilities.map((item) => (
              <li>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Experience;
