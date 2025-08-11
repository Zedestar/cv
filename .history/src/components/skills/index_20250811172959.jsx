import { FaPuzzlePiece } from "react-icons/fa";

function Skills() {
  return (
    <div>
      <div className="flex items-center">
        <div className="h-7 w-7 rounded-full bg-green text-white flex items-center justify-center space-x-2">
          <FaPuzzlePiece />
        </div>
        <p className="text-lg font-bold text-green">Skills</p>
      </div>
    </div>
  );
}

export default Skills;
