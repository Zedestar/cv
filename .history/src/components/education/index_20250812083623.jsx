import educationData from "./education-data";

function Education({ item }) {
  return (
    <div>
      {educationData.map((item, index) => (
        <div>
          <p className="font-bold text-lg text-gray-800">{item.level}</p>
          <p className="font-medium text-gray-600">{item.institution}</p>
          <p className="font-light text-gray-500">{item.location}</p>
          <i className="text-sm text-gray-400">{item.graduation_date}</i>
        </div>
      ))}
    </div>
  );
}

export default Education;
