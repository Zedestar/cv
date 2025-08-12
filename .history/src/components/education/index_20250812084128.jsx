import { FaGraduationCap } from "react-icons/fa";
import educationData from "./education-data";

function Education() {
  return (
    <div className="space-y-6">
      {educationData.map((item, index) => (
        <div
          key={index}
          className="flex items-start p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          {/* Icon */}
          <div className="flex-shrink-0 mt-1">
            <FaGraduationCap className="text-2xl text-blue-600" />
          </div>

          {/* Text */}
          <div className="ml-4">
            <p className="font-bold text-lg text-gray-800">{item.level}</p>
            <p className="font-medium text-gray-600">{item.institution}</p>
            <p className="font-light text-gray-500">{item.location}</p>
            <i className="text-sm text-gray-400">{item.graduation_date}</i>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Education;
