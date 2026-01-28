import "./StyleHeader/NotificationModal.css";

function NotificationModal({ onClose }) {
  return (
    <div className="notification-modal">
      <h2>Уведомления</h2>
      <p>Здесь будут уведомления.</p>
      <button onClick={onClose}>Закрыть</button>
    </div>
  );
}

export default NotificationModal;
