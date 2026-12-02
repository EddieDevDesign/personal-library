import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <h1>Personal Library</h1>
      <p>Organize your books and track your reading progress.</p>
    </main>
  );
}

export default App;
