import { useEffect, useState } from "react";

function Tests() {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/tests") // убрали credentials
      .then(res => res.json())
      .then(data => setTests(data))
      .catch(err => console.error("Ошибка загрузки тестов:", err));
  }, []);

  return (
    <div>
      <h2>Страница: Тесты</h2>
      <ul>
        {tests.map(t => (
          <li key={t.id}>
            {t.title} — {t.subject}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tests;
