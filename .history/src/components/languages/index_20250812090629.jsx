import languageData from "./languageData";

function Languages({ item }) {
  return (
    <ul className="list-disc pl-4">
      {languageData.map((item) => (
        <li key={item.language} className="">
          <p>
            <b>{item.language}</b> - {item.proficiency}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default Languages;
