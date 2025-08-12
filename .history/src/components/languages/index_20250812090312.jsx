import languageData from "./languageData";

function Languages({ item }) {
  return (
    <ul>
      {languageData.map((item) => (
        <li key={item.language}>
          <p>
            <b>{item.language}</b> - {item.proficiency}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default Languages;
