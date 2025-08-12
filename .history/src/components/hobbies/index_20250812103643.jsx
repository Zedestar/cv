import HobbieData from "./hobbies-data";

function Hobbies() {
  return (
    <ul>
      {HobbieData.map((hobbie, index) => (
        <li key={index}>
          <p>{hobbie.icon}</p>
          <p>{hobbie.hobbie}</p>
        </li>
      ))}
    </ul>
  );
}

export default Hobbies;
