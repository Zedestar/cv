import SecondTopLeftItem from "./item";
import secondTopLeftData from "./second-top-left-data";

function SecondFromTopLeft() {
  return (
    <ul className="flex flex-col space-y-2 w-fit">
      {secondTopLeftData.map((item) => (
        <SecondTopLeftItem item={item} key={item.id} />
      ))}
    </ul>
  );
}

export default SecondFromTopLeft;
