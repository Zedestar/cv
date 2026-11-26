function TitleSkill({ icon, content }) {
  return (
    <h2 className="mt-4 mb-1.5 flex items-center gap-2 border-b border-lime-800 pb-1 text-lg font-bold text-lime-800 break-after-avoid">
      <span className="text-base">{icon}</span>
      {content}
    </h2>
  );
}

export default TitleSkill;
