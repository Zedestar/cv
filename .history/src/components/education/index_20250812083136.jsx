import educationData from "./education-data";

function Education({ item }) {
  return (
    <div>
      {educationData.map((item, index) => (
        <div key={index}>
          <p className="font-bold text-lg">{item.level}</p>
          <p>{item.institution}</p>
          <p>{item.location}</p>
          <p>{item.graduation_date}</p>
        </div>
      ))}
    </div>
  );
}

export default Education;
