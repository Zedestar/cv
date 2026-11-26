import SecondFromTopLeft from "./components/secondFromTop/second-top-left";
import zede from "../src/assets/images/zede.png";
import SelfMotivation from "./components/selfMotivation";
import PersonalDetails from "./components/personalDetails";
import FirstTopLeft from "./components/firstTopLeft";
import TitleSkill from "./components/skills";
import {
  FaGraduationCap,
  FaPuzzlePiece,
  FaSuitcase,
  FaTools,
} from "react-icons/fa";
import SkillItem from "./components/skillItem";
import Experience from "./components/experience";
import Education from "./components/education";
import PersonalProjects from "./components/personalProjects";
import Accomplishments from "./components/accomplishments";
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";

function App() {
  const contentRef = useRef(null);
  const reactToPrintFn = useReactToPrint({
    contentRef,
    documentTitle: "Melkizedeki_Magota_CV",
    pageStyle:
      "@page { size: A4; margin: 12mm 14mm; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }",
  });
  return (
    <div className="min-h-screen bg-gray-200 py-6 print:min-h-0 print:bg-white print:py-0">
      <div
        ref={contentRef}
        className="cv-page mx-auto w-full max-w-[210mm] bg-white px-[14mm] py-[12mm] text-gray-900 shadow-xl"
      >
        <header className="flex items-start justify-between gap-4 border-t-4 border-lime-800 pt-3">
          <div className="space-y-2">
            <FirstTopLeft />
            <SecondFromTopLeft />
            <PersonalDetails />
          </div>
          <img
            src={zede}
            alt="Melkizedeki Magota"
            className="h-28 w-auto rounded-sm object-cover"
          />
        </header>
        <SelfMotivation />
        <TitleSkill icon={<FaPuzzlePiece />} content={"Skills"} />
        <SkillItem />
        <TitleSkill icon={<FaSuitcase />} content={"Experience"} />
        <Experience />
        <TitleSkill icon={<FaGraduationCap />} content={"Education"} />
        <Education />
        <TitleSkill icon={<FaTools />} content={"Personal Projects"} />
        <PersonalProjects />
        <Accomplishments />
      </div>
      <div className="no-print mt-4 flex items-center justify-center">
        <button
          onClick={() => reactToPrintFn()}
          className="rounded-lg bg-lime-800 p-2 text-lg font-medium text-white"
        >
          Print the document
        </button>
      </div>
    </div>
  );
}

export default App;
