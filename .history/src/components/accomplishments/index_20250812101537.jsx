import accomplishmentData from "./accomplishment-data";

function Accomplishments() {
  return (
    <ul className="list-disc">
      {accomplishmentData.map((accomplishmentData, index) => (
        <li></li>
      ))}
    </ul>
  );
}

export default Accomplishments;
