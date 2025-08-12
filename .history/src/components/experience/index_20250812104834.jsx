import experienceData from "./experience-data";

function Experience() {
  return (
    <div className="space-y-3 ml-2">
      {experienceData.map((item) => (
        <div key={item.id} className="">
          <p className="font-bold text-lg">{item.title}</p>
          <i>{item.company}</i> &nbsp;
          <i>{item.date}</i>
          <ul className="list-disc text-sm font-extralight space-y-1 pl-5">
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
