function DynamicList({ length, active }) {
  const items = Array.from({ length: length }, (_, index) => index + 1);
  return (
    <ul className="flex space-x-1">
      {items.map((item) => (
        <li
          key={item.index}
          className={`h-3 w-3 rounded-full ${
            item.index <= active ? "bg-lime-800" : "bg-gray-100"
          } text-transparent`}
        >
          k
        </li>
      ))}
    </ul>
  );
}

export default DynamicList;
