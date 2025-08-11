import { FaRegPuzzlePiece } from "react-icons/fa";

function Skills() {
  return (
    <div>
      <div className="flex items-center">
        <div className="h-8 w-8 rounded-full bg-green text-white flex items-center justify-center">
          <FaRegPuzzlePiece />
        </div>
        <p className="text-lg font-bold text-green">Skills</p>
      </div>
    </div>
  );
}

export default Skills;
