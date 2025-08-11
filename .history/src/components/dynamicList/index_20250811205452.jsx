function DynamicList({ length }) {
  const items = Array.from({ length: length }, (_, index) => index + 1);
  return (
    <ul className="flex space-x-1">
      {items.map((item) => (
        <li className="h-3 w-3 rounded-full bg-lime-800 text-transparent">k</li>
      ))}
    </ul>
  );
}

export default DynamicList;
