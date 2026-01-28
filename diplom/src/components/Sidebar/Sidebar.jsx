import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <NavLink to="/rooms" className={({ isActive }) => isActive ? "link active" : "link"}>
          Комнаты
        </NavLink>
        <NavLink to="/questions" className={({ isActive }) => isActive ? "link active" : "link"}>
          Вопросы
        </NavLink>
        <NavLink to="/tests" className={({ isActive }) => isActive ? "link active" : "link"}>
          Тесты
        </NavLink>
        <NavLink to="/rating" className={({ isActive }) => isActive ? "link active" : "link"}>
          Рейтинг
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
