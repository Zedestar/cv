import experienceData from "./experience-data";

function Bullets({ lines }) {
  return (
    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[10pt] leading-snug">
      {lines.map((line) => (
        <li key={line} className="break-inside-avoid">{line}</li>
      ))}
    </ul>
  );
}

function Experience() {
  return (
    <div className="space-y-3">
      {experienceData.map((item) => (
        <div key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 break-after-avoid">
            <h3 className="text-[11pt] font-bold">{item.title}</h3>
            <span className="text-[10pt] text-gray-600">{item.date}</span>
          </div>
          <p className="text-[10pt] italic">{item.company}</p>
          {item.responsibilities && <Bullets lines={item.responsibilities} />}
          {item.groups?.map((group) => (
            <div key={group.heading} className="mt-1.5">
              <p className="text-[10pt] font-semibold text-lime-800 break-after-avoid">
                {group.heading}
              </p>
              <Bullets lines={group.items} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Experience;
