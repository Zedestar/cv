import educationData from "./education-data";

function Education({ item }) {
  return (
    <div className="space-y-6">
      {educationData.map((item, index) => (
        <div className="flex items-center space-x-1">
          <div className="bg-lime-800">{<item.icon />}</div>
          <div key={index} className="">
            <p className="font-bold text-lg">{item.level}</p>
            <div className="pl-2">
              <p className="font-medium">{item.institution}</p>
              <p className="font-light">{item.location}</p>
              <i className="text-sm font-extralight">{item.graduation_date}</i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Education;
