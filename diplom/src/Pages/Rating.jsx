import { useEffect, useState } from "react";

function Rating() {
  const [rating, setRating] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/rating") // убрали credentials
      .then(res => res.json())
      .then(data => setRating(data))
      .catch(err => console.error("Ошибка загрузки рейтинга:", err));
  }, []);

  return (
    <div>
      <h2>Страница: Рейтинг студентов</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Имя</th>
            <th>Баллы</th>
          </tr>
        </thead>
        <tbody>
          {rating.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Rating;
