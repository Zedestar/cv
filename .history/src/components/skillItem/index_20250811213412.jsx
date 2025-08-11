import DynamicList from "../dynamicList";
import skillItemData from "./skill-item-data";

function SkillItem() {
  return (
    <div className="flex items-center justify-between">
      {skillItemData.map((item) => (
        <>
          <div className="flex">
            <b>{item.skillName}:&nbsp;</b>
            <p>{item.skills}</p>
          </div>
          <DynamicList active={4} />
        </>
      ))}
    </div>
  );
}

export default SkillItem;
