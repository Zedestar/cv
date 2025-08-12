function Languages({ item }) {
  return (
    <ul>
      <li>
        {" "}
        <p>
          <b>{item.language}</b> - {item.proficiency}
        </p>
      </li>
    </ul>
  );
}

export default Languages;
