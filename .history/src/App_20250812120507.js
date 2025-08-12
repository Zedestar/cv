import SecondFromTopLeft from "./components/secondFromTop/second-top-left";
import zede from "../src/assets/images/zede.png";
import SelfMotivation from "./components/selfMotivation";
import FirstTopLeft from "./components/firstTopLeft";
import TitleSkill from "./components/skills";
import {
  FaGraduationCap,
  FaLanguage,
  FaPuzzlePiece,
  FaSmile,
  FaSuitcase,
  FaTools,
  FaTrophy,
} from "react-icons/fa";
import SkillItem from "./components/skillItem";
import Experience from "./components/experience";
import Education from "./components/education";
import Languages from "./components/languages";
import PersonalProjects from "./components/personalProjects";
import Accomplishments from "./components/accomplishments";
import Hobbies from "./components/hobbies";
import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";

function App() {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    onBeforeGetContent: () => {
      console.log(
        "#########The current component to print",
        componentRef.current
      );
    },
    content: () => {
      console.log(
        "#########The current component to print",
        componentRef.current
      );
      return componentRef.current;
    },
  });
  return (
    <div>
      <div className="flex items-center justify-center mt-4">
        <button
          onClick={handlePrint}
          className="bg-lime-800 p-2 rounded-lg text-white text-lg font-medium"
        >
          Print the document
        </button>
      </div>
      <div ref={componentRef} className="h-fit w-6/12 mx-auto my-4 shadow-xl">
        <div className="w-full flex">
          <div className="bg-lime-800 text-transparent w-28">hey</div>
          <div className="py-4 px-2 flex-1 justify-between  bg-gray-100">
            <div className="w-full flex justify-between">
              <div className="space-y-3">
                <FirstTopLeft />
                <SecondFromTopLeft />
              </div>
              <div>
                <img src={zede} alt="ima" className="h-36" />
              </div>
            </div>
            <SelfMotivation />
            <TitleSkill icon={<FaPuzzlePiece />} content={"Skills"} />
            <SkillItem />
            <TitleSkill icon={<FaSuitcase />} content={"Experience"} />
            <Experience />
            <TitleSkill icon={<FaGraduationCap />} content={"Education"} />
            <Education />
            <TitleSkill icon={<FaLanguage />} content={"Languages"} />
            <Languages />
            <TitleSkill icon={<FaTools />} content={"Personal Projects"} />
            <PersonalProjects />
            <TitleSkill icon={<FaTrophy />} content={"Accomplishments"} />
            <Accomplishments />
            <TitleSkill icon={<FaSmile />} content={"Hobbies"} />
            <Hobbies />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
