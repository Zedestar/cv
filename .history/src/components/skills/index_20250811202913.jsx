import { FaPuzzlePiece } from "react-icons/fa";

function TitleSkill() {
  return (
    <div>
      <div className="flex items-center space-x-2">
        <div className="h-7 w-7 rounded-full bg-lime-800 text-white flex items-center justify-center">
          <FaPuzzlePiece />
        </div>
        <p className="text-lg font-bold text-lime-800">Skills</p>
      </div>
    </div>
  );
}

export default TitleSkill;
