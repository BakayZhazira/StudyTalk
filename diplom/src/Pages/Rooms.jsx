import { useEffect, useState } from "react";

function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/rooms") // убрали credentials
      .then(res => res.json())
      .then(data => setRooms(data))
      .catch(err => console.error("Ошибка загрузки комнат:", err));
  }, []);

  return (
    <div>
      <h2>Страница: Комнаты</h2>
      <ul>
        {rooms.map(r => (
          <li key={r.id}>
            {r.name} — {r.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Rooms;
