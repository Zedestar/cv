import educationData from "./education-data";

function Education() {
  return (
    <div className="space-y-2">
      {educationData.map((item) => (
        <div key={item.level} className="flex gap-2 break-inside-avoid">
          <span className="mt-1 text-lime-800">
            <item.icon />
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h3 className="text-[11pt] font-bold">
                {item.level}
                <span className="font-normal">
                  , {item.institution}, {item.location}
                </span>
              </h3>
              <span className="text-[10pt] text-gray-600">
                {item.graduation_date}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Education;
