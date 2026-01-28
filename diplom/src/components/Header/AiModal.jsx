import "./StyleHeader/AiModal.css";

function AiModal({ onClose }) {
  return (
    <div className="ai-modal">
      <h2>ИИ ассистент</h2>
      <input type="text" placeholder="Задай вопрос..." />
      <button>Отправить</button>
      <button onClick={onClose}>Закрыть</button>
    </div>
  );
}

export default AiModal;