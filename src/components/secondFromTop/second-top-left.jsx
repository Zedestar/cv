import SecondTopLeftItem from "./item";
import secondTopLeftData from "./second-top-left-data";

function SecondFromTopLeft() {
  return (
    <ul className="flex flex-col gap-1 text-[10pt]">
      {secondTopLeftData.map((item) => (
        <SecondTopLeftItem item={item} key={item.id} />
      ))}
    </ul>
  );
}

export default SecondFromTopLeft;
