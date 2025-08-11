import secondTopLeftData from "./second-top-left-data";

function SecondFromTopLeft() {
  return (
    <ul className="flex flex-col space-y-2 w-fit">
      {secondTopLeftData.map((item) => (
        <SecondFromTopLeft item={item} />
      ))}
    </ul>
  );
}

export default SecondFromTopLeft;
