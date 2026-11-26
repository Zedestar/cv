function SecondTopLeftItem({ item }) {
  return (
    <li className="flex items-center gap-2">
      <span className="h-5 w-5 shrink-0 rounded-full flex items-center justify-center bg-lime-800 text-white text-[10px]">
        {item.icon}
      </span>
      {item.href ? (
        <a href={item.href} className="hover:underline">
          {item.content}
        </a>
      ) : (
        <span>{item.content}</span>
      )}
    </li>
  );
}

export default SecondTopLeftItem;
