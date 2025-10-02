import { createContext, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { useReducer } from "react";
const taskList = createContext();

const Pro = ({ children }) => {
  const intialState = {
    title: "",
    text: "",
    tasks: [],
  };

  const redfunc = (state, action) => {
    switch (action.type) {
      case "setText":
        return { ...state, text: action.payload };
      case "setTitle":
        return { ...state, title: action.payload };
      case "addAll": {
        const newTask = {
          id: uuidv4(),
          title: state.title,
          text: state.text,
          isPinned: false,
          isBin: false,
          isArchieve: false,
        };
        return {
          ...state,
          tasks: [...state.tasks, newTask],
          title: "",
          text: "",
        };
      }
      case "setPin": {
        const ntask = state.tasks.map((items) =>
          items.id === action.payload
            ? { ...items, isPinned: !items.isPinned,isBin:false,isArchieve:false}
            : items
        );
        console.log(ntask);
        return { ...state, tasks: ntask };
      }
         case "setBin": {
        const ntask = state.tasks.map((items) =>
          items.id === action.payload
            ? { ...items, isBin: !items.isBin ,isPinned:false,isArchieve:false}
            : items
        );
        console.log(ntask);
        return { ...state, tasks: ntask };
      }
         case "setArchive": {
        const ntask = state.tasks.map((items) =>
          items.id === action.payload
            ? { ...items, isArchieve: !items.isArchieve,isPinned:false,isBin:false }
            : items
        );
        console.log(ntask);
        return { ...state, tasks: ntask };
      }
      case "removeCompletely":{
        const ntask=state.tasks.filter((items)=>
          items.id!==action.payload
        )
        return {
          ...state,
          tasks:ntask
        }
      }

      default:
        return state;
    }
  };
  const [state, dispatch] = useReducer(redfunc, intialState);

  return (
    <taskList.Provider value={{ state, dispatch }}>
      {children}
    </taskList.Provider>
  );
};

const useNotes = () => useContext(taskList);

export { useNotes, Pro };
