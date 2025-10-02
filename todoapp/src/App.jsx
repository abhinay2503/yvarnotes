import { Route, Routes } from "react-router-dom";
import { NavBar } from "./Components/NavBar";
import { SideBar } from "./Components/SideBar";
import MainPage from "./Components/Main/Main";
import { Arcive } from "./Components/Archive/Archive";
import { Imp } from "./Components/Important/Important";
import { Bin } from "./Components/Bin/Bin";
function App() {
  return (
    <>
      <NavBar />
      <main className="flex">
        <SideBar className="w-64" /> {/* Sidebar width */}
        <div className="flex-1 p-4">
          {" "}
          {/* Main content fills remaining space */}
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/archive" element={<Arcive />} />
            <Route path="/important" element={<Imp />} />
            <Route path="/bin" element={<Bin />} />
          </Routes>
        </div>
      </main>
    </>
  );
}
export default App;
