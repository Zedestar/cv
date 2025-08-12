import accomplishmentData from "./accomplishment-data";

function Accomplishments() {
  return (
    <ul className="list-disc pl-6 ml-2">
      {accomplishmentData.map((accomplishmentData, index) => (
        <li key={index}>
          <p>{accomplishmentData.description}</p>
          <a
            href={accomplishmentData.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {accomplishmentData.link}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Accomplishments;
