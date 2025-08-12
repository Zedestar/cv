import HobbieData from "./hobbies-data";

function index() {
  return (
    <ul>
      {HobbieData.map((hobbie, index) => (
        <li key={index}>
          <p>{hobbie.hobbie}</p>
        </li>
      ))}
    </ul>
  );
}

export default index;
