import experienceData from "./experience-data";

function Experience() {
  return (
    <div>
      {experienceData.map((item) => (
        <div>
          <p>{item.title}</p>
          <i>{item.location}</i>
          <i>2024-7 nsbp;</i>
          <ul>
            <li></li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Experience;
