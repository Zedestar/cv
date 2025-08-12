import HobbieData from "./hobbies-data";

function Hobbies() {
  return (
    <ul className="space-y-1 pl-1 ml-2">
      {HobbieData.map((hobbie, index) => (
        <li key={index} className="flex items-center space-x-2">
          <div className="bg-lime-800 text-white h-8 flex items-center justify-center px-1 rounded-sm">
            {hobbie.icon}
          </div>
          <p>{hobbie.hobbie}</p>
        </li>
      ))}
    </ul>
  );
}

export default Hobbies;
