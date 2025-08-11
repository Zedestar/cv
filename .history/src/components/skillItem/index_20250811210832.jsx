import DynamicList from "../dynamicList";

function SkillItem() {
  return (
    <div className="flex items-center justify-between">
      {/* <div className="h-2 w-2 rounded-full bg-lime-800 text-transparent">f</div> */}
      <div className="flex">
        <b>Language:</b>
        <p>Python, Jave, C++, C#, Php, JavaScript, Dart</p>
      </div>
      <DynamicList length={5} active={4} />
    </div>
  );
}

export default SkillItem;
