import DynamicList from "../dynamicList";
import skillItemData from "./skill-item-data";

function SkillItem() {
  return (
    <div className="space-y-2">
      {skillItemData.map((item) => (
        <div className="flex items-center justify-between">
          <div className="flex w-[80%]">
            <b>{item.skillName}:&nbsp;</b>
            <p>{item.skills}</p>
          </div>
          <DynamicList active={item.active} />
        </div>
      ))}
    </div>
  );
}

export default SkillItem;
