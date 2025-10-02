import { useNotes } from "../../Context/Context";

export const Bin = () => {
  const { state, dispatch } = useNotes();
  const addToImp = (id) => dispatch({ type: "setPin", payload: id });
  console.log(state.tasks);
  const setArchieve = (id) => {
    dispatch({ type: "setArchive", payload: id });
  };
  const removeCompletely = (id) => {
    dispatch({ type: "removeCompletely", payload: id });
  };
  return (
    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {state.tasks.map(
        ({ id, title, text, isBin,isPinned }) =>
          
          isBin &&
           (
            <div
              key={id}
              className="flex flex-col border border-amber-400 rounded-lg p-3 bg-yellow-50 shadow-sm"
            >
              <div className="flex justify-between items-center font-semibold mb-2">
                <span>{title}</span>
                <button onClick={() => addToImp(id)}>
                  <span className="material-symbols-outlined hover:text-red-700 text-amber-500">
                     {isPinned?"bookmark_star":"bookmark_remove"}
                  </span>
                </button>
              </div>
              <div className="flex justify-between items-center text-gray-700">
                <span>{text}</span>
                <div className="flex gap-2 text-gray-500">
                  <button onClick={() => setArchieve(id)}>
                    <span className="material-symbols-outlined cursor-pointer hover:text-blue-600">
                      archive
                    </span>
                  </button>
                  <button onClick={() => removeCompletely(id)}>
                    <span className="material-symbols-outlined cursor-pointer hover:text-red-600">
                      delete
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )
      )}
    </div>
  );
};
