import SecondFromTopLeft from "./components/secondFromTop/second-top-left";
import zede from "../src/assets/images/zede.png";
import SelfMotivation from "./components/selfMotivation";
import FirstTopLeft from "./components/firstTopLeft";
import Skills from "./components/skills";

function App() {
  return (
    <div className="h-fit w-7/12 mx-auto my-4 shadow-xl">
      <div className="w-full flex">
        <div className="bg-lime-800 text-transparent w-28">hey</div>
        <div className="py-4 px-2 flex-1 justify-between space-y-3 bg-gray-200">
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
          <Skills />
        </div>
      </div>
    </div>
  );
}

export default App;
