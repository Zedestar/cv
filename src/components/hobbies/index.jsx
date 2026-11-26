import HobbieData from "./hobbies-data";

function Hobbies() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
      {HobbieData.map((hobbie) => (
        <li key={hobbie.id} className="flex items-center gap-2">
          <span className="text-lime-800">{hobbie.icon}</span>
          {hobbie.hobbie}
        </li>
      ))}
    </ul>
  );
}

export default Hobbies;
