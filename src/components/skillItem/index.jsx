import skillItemData from "./skill-item-data";

function SkillItem() {
  return (
    <dl className="grid grid-cols-[max-content_1fr] gap-x-3 gap-y-1 text-[10pt]">
      {skillItemData.map((item) => (
        <div key={item.id} className="contents">
          <dt className="font-semibold">{item.skillName}</dt>
          <dd>{item.skills}</dd>
        </div>
      ))}
    </dl>
  );
}

export default SkillItem;
