function SecondTopLeftItem({ item }) {
  return (
    <li className="flex items-center justify-between space-x-1">
      <div className="h-6 w-6 rounded-full flex items-center justify-center bg-lime-800 text-white">
        {item.icon}
      </div>
      <div>
        <p>{item.content}</p>
      </div>
    </li>
  );
}

export default SecondTopLeftItem;
