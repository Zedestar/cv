import SecondFromTopLeft from "./components/secondFromTop/second-top-left";
import zede from "../src/assets/images/zede.png";
import SelfMotivation from "./components/selfMotivation";

function App() {
  return (
    <div className="h-fit w-7/12 mx-auto my-4 shadow-xl">
      <div className="w-full flex">
        <div className="bg-green text-transparent w-28">hey</div>
        <div className="py-4 px-2 flex-1 justify-between">
          <div className="w-full flex justify-between">
            <div className="space-y-1">
              <div className="space-y-2">
                <p className="text-4xl font-bold text-green">MELKIZEDEKI</p>
                <p className="text-4xl font-bold text-green">MAGOTA</p>
                <p className="font-thin">Software Engineer</p>
              </div>
              <SecondFromTopLeft />
            </div>
            <div>
              <img src={zede} alt="ima" className="h-36" />
            </div>
          </div>
          <SelfMotivation />
        </div>
      </div>
    </div>
  );
}

export default App;
