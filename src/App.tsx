import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [date, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      (setNow(new Date()), 1000);
    });
    return () => clearInterval(id);
  }, []);

  const appName = import.meta.env.VITE_APP_NAME ?? "Unknown";
  const appEnv = import.meta.env.VITE_API_ENV ?? "Unknown";

  return (
    <div>
      <h1>Docker Study Demostration</h1>
      <ul>
        <li>
          <strong>APP_ENV:</strong> {appEnv}
        </li>
        <li>
          <strong>APP_NAME:</strong> {appName}
        </li>
        <li>
          <strong>Current Time:</strong> {date.toLocaleTimeString()}
        </li>
      </ul>
    </div>
  );
}

export default App;
