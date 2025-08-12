import HobbieData from "./hobbies-data";

function index() {
  return (
    <ul>
      {HobbieData.map((hobbie, index) => (
        <li key={index}>{hobbie.hobbie}</li>
      ))}
    </ul>
  );
}

export default index;
