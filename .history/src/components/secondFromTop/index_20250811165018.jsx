import secondTopLeftData from "./second-top-left-data";

function SecondFromTopLet() {
  return (
    <ul className="flex flex-col space-y-2 w-fit">
      {secondTopLeftData.map((item) => (
        <SecondFromTopLet item={item} />
      ))}
    </ul>
  );
}

export default SecondFromTopLet;
