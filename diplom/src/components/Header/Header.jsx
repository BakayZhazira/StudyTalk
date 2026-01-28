import { useState } from "react";
import NotificationModal from "./NotificationModal.jsx";
import AiModal from "./AiModal.jsx";
import TimerModal from "./TimerModal.jsx";
import CalendarModal from "./CalendarModal.jsx";
import ProfileModal from "./ProfileModal.jsx";

function Header() {
  const [openModal, setOpenModal] = useState(null);

  return (
    <header style={{ padding: "20px", background: "#f5f5f5", borderBottom: "1px solid #ccc" }}>
      

      {/* Кнопки */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button onClick={() => setOpenModal("notifications")}>Уведомления</button>
        <button onClick={() => setOpenModal("ai")}>ИИ ассистент</button>
        <button onClick={() => setOpenModal("timer")}>Таймер</button>
        <button onClick={() => setOpenModal("calendar")}>Календарь</button>
        <button onClick={() => setOpenModal("profile")}>Профиль</button>
      </div>

      {/* Модалки */}
      {openModal === "notifications" && (
        <NotificationModal onClose={() => setOpenModal(null)} />
      )}
      {openModal === "ai" && (
        <AiModal onClose={() => setOpenModal(null)} />
      )}
      {openModal === "timer" && (
        <TimerModal onClose={() => setOpenModal(null)} />
      )}
      {openModal === "calendar" && (
        <CalendarModal onClose={() => setOpenModal(null)} />
      )}
      {openModal === "profile" && (
        <ProfileModal onClose={() => setOpenModal(null)} />
      )}
    </header>
  );
}

export default Header;
