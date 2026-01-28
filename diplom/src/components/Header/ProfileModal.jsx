import "./StyleHeader/ProfileModal.css";

function ProfileModal({ onClose }) {
  return (
    <div className="profile-modal">
      <h2>Профиль</h2>
      <button>Настройки</button>
      <button>Выход</button>
      <button onClick={onClose}>Закрыть</button>
    </div>
  );
}

export default ProfileModal;
