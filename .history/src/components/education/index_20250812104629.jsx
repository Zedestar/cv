import educationData from "./education-data";

function Education({ item }) {
  return (
    <div className="space-y-6 ml-2">
      {educationData.map((item, index) => (
        <div className="flex  space-x-1">
          <div className="bg-lime-800 w-8 flex items-center justify-center text-white shadow-lg rounded-sm">
            {<item.icon />}
          </div>
          <div key={index} className="">
            <p className="font-bold text-lg">{item.level}</p>
            <div className="">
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
