import "./StyleHeader/TimerModal.css";


function TimerModal({ onClose }) {
  return (
    <div className="timer-modal">
      <h2>Таймер</h2>
      <p>Здесь можно будет добавить логику таймера.</p>
      <button onClick={onClose}>Закрыть</button>
    </div>
  );
}

export default TimerModal;   // 🔑 добавь default
