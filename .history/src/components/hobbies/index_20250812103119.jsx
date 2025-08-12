import HobbieData from "./hobbies-data";

function index() {
  return (
    <ul>
      {HobbieData.map((hobbie, index) => (
        <li key={index}><p>
            
            
            
            </p>{hobbi
            e.hobbie}
            </li>
      ))}
    </ul>
  );
}

export default index;
