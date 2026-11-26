import languageData from "./languageData";

function Languages() {
  return (
    <ul className="flex flex-wrap gap-x-6 text-[10pt]">
      {languageData.map((item) => (
        <li key={item.language}>
          <b>{item.language}</b>: {item.proficiency}
        </li>
      ))}
    </ul>
  );
}

export default Languages;
