import { useNotes } from "../../Context/Context";
function MainPage() {
  const { state, dispatch } = useNotes();
  const setTitle = (e) =>
    dispatch({ type: "setTitle", payload: e.target.value });
  const setText = (e) => dispatch({ type: "setText", payload: e.target.value });
  const setAll = () => dispatch({ type: "addAll" });
  const addToImp = (id) => dispatch({ type: "setPin", payload: id });
  console.log(state.tasks);
  const setArchieve = (id) => {
    dispatch({ type: "setArchive", payload: id });
  };
  const setBin = (id) => {
    dispatch({ type: "setBin", payload: id });
  };
  return (
    <>
      <main className="p-4">
        <div className="flex gap-4">
          <div className="flex flex-col w-full">
            {/* Input Section */}
            <div className="flex flex-col border border-gray-300 rounded-lg p-4 relative bg-white shadow-md">
              <input
                value={state.title}
                onChange={setTitle}
                type="text"
                placeholder="Enter title"
                className="border-b border-gray-300 outline-none p-2 mb-2 rounded"
              />
              <textarea
                value={state.text}
                onChange={setText}
                placeholder="Enter text"
                className="border border-gray-300 outline-none p-2 rounded resize-none min-h-[80px]"
              />
              <button
                onClick={setAll}
                className="absolute bottom-2 right-2 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.tasks.map(({ id, title, text,isPinned,isBin,isArchieve }) => (
                !isBin && 
                <div
                  key={id}
                  className="flex flex-col border border-amber-400 rounded-lg p-3 bg-yellow-50 shadow-sm"
                >
                  <div className="flex justify-between items-center font-semibold mb-2">
                    <span>{title}</span>
                    <button onClick={() => addToImp(id)}>
                      <span  className={`material-symbols-outlined ${isPinned ? "text-blue-700" : "hover:text-blue-700"}`}>{isPinned?"bookmark_star":"bookmark_remove"}</span>
                    </button>
                  </div>
                  <div className="flex justify-between items-center text-gray-700">
                    <span>{text}</span>
                    <div className="flex gap-2 text-gray-500">
                      <button onClick={() => setArchieve(id)}>
                        <span className={`material-symbols-outlined ${isArchieve?"text-green-700 hover:text-green-700":" hover:text-green-700"} `}>
                          archive
                        </span>
                      </button>
                      <button onClick={() => setBin(id)}>
                        <span className={`material-symbols-outlined ${isBin?"text-red-800 hover:text-red-800":"hover:text-red-800"}`}>
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default MainPage;
