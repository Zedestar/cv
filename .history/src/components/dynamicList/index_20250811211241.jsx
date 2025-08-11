function DynamicList({ active }) {
  const items = Array.from({ length: 5 }, (_, index) => index + 1);
  return (
    <ul className="flex space-x-1">
      {items.map((item) => (
        <li
          key={item.index}
          className={`h-3 w-3 rounded-full ${
            item <= active ? "bg-lime-800" : "bg-gray-500"
          } text-transparent`}
        >
          k
        </li>
      ))}
    </ul>
  );
}

export default DynamicList;
