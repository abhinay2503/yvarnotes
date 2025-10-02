import { NavLink, Route } from "react-router-dom";

export const SideBar = () => {
  const getStyles = ({ isActive }) => {
        const styles = 'flex align-center gap-1 px-2 py-1 rounded-tr-full rounded-br-full'
        return isActive ? `text-slate-50 bg-indigo-800 ${styles}` : `hover:bg-indigo-800 hover:text-slate-50 ${styles}`
    }
  return (
    <aside className="flex flex-col p-2  border-r border-gray-200  w-32 h-screen shadow  gap-3">
      <NavLink className={getStyles} to="/">
        <span className="material-symbols-outlined">home</span>
        <span>Home</span>
      </NavLink>
      <NavLink className={getStyles} to="/archive">
        <span className="material-symbols-outlined">archive</span>
        <span>archive</span>
      </NavLink>
      <NavLink className={getStyles} to="/important">
        <span className="material-symbols-outlined">bookmark_star</span>
                <span>imp</span>
      </NavLink>
      <NavLink className={getStyles} to="/bin">
        <span className="material-symbols-outlined">delete</span>
        <span>bin</span>
      </NavLink>
    </aside>
  );
};
