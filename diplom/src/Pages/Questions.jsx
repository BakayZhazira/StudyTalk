import { useEffect, useState } from "react";

function Questions() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/questions")
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(err => console.error("Ошибка загрузки вопросов:", err));
  }, []);

  return (
    <div>
      <h2>Страница: Вопросы</h2>
      <ul>
        {questions.map(q => (
          <li key={q.id}>{q.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default Questions;
