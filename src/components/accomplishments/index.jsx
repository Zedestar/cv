import accomplishmentData from "./accomplishment-data";

/** One line of links under the projects. */
function Accomplishments() {
  return (
    <p className="mt-1.5 text-[10pt] leading-snug">
      <span className="font-semibold">More work: </span>
      {accomplishmentData.map((item, i) => (
        <span key={item.link}>
          {i > 0 && " · "}
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline"
          >
            {item.label}
          </a>
        </span>
      ))}
    </p>
  );
}

export default Accomplishments;
