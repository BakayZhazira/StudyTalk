import "./StyleHeader/CalendarModal.css";

function CalendarModal({ onClose }) {
  return (
    <div className="modal">
      <h2>Календарь</h2>
      <input type="text" placeholder="Добавить дело..." />
      <button>Сохранить</button>
      <button onClick={onClose}>Закрыть</button>
    </div>
  );
}
export default CalendarModal;
