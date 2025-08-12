function TitleSkill({ icon, content }) {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <div className="h-7 w-7 rounded-full bg-lime-800 text-white flex items-center justify-center text-xl">
          {icon}
        </div>
        <p className="text-xl font-bold text-lime-800">{content}</p>
      </div>
    </div>
  );
}

export default TitleSkill;
