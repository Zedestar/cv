import { FaBeer } from "react-icons/fa";

function App() {
  return (
    <div className="h-fit w-7/12 mx-auto my-4 shadow-xl">
      <div className="w-full flex">
        <div className="bg-green text-transparent w-28">hey</div>
        <div className="py-4 px-2 flex-1 justify-between">
          <div className="w-full flex justify-between">
            <div className="space-y-1">
              <div>
                <p className="text-4xl font-bold text-green">MELKIZEDEKI</p>
                <p className="text-4xl font-bold text-green">MAGOTA</p>
                <p className="font-thin">Software Engineer</p>
              </div>
              <ul className="flex flex-col space-y-2 w-fit">
                <li className="flex items-center justify-between space-x-1">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center bg-green text-white">
                    <FaBeer />
                  </div>
                  <div>
                    <p>41218, Dodoma dodoma</p>
                  </div>
                </li>
                <li className="flex items-center justify-between space-x-1">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center bg-green text-white">
                    <FaBeer />
                  </div>
                  <div>
                    <p>41218, Dodoma dodoma</p>
                  </div>
                </li>
                <li className="flex items-center justify-between space-x-1">
                  <div className="h-8 w-8 rounded-full flex items-center justify-center bg-green text-white">
                    <FaBeer />
                  </div>
                  <div>
                    <p>41218, Dodoma dodoma</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <p>passport</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
