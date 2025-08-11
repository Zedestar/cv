import DynamicList from "../dynamicList";
import skillItemData from "./skill-item-data";

function SkillItem() {
  return (
    <div className="flex items-center justify-between">
     {
      skillItemData.map((item)=> <>
      
      <div className="flex">
        <b>{item.}:&nbsp;</b>
        <p>Python, Jave, C++, C#, Php, JavaScript, Dart</p>
      </div>
      <DynamicList active={4} />
      
      </>)
     }
      
    </div>
  );
}

export default SkillItem;
