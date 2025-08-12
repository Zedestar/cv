import HobbieData from "./hobbies-data";

function Hobbies() {
  return (
    <ul>
      {HobbieData.map((hobbie, index) => (
        <li key={index} className="flex items-center justify-center">
          <div>{hobbie.icon}</div>
          <p>{hobbie.hobbie}</p>
        </li>
      ))}
    </ul>
  );
}

export default Hobbies;
