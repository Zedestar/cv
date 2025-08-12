function TitleSkill({ icon, content }) {
  return (
    <div className="mt-7 mb-2">
      <div className="flex items-center space-x-2">
        <div className="h-12 w-12 rounded-full bg-lime-800 text-white flex items-center justify-center text-2xl">
          {icon}
        </div>
        <p className="text-2xl font-bold text-lime-800">{content}</p>
      </div>
    </div>
  );
}

export default TitleSkill;
