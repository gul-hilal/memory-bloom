import { useState } from "react";
import img from "./assets/art/the_first_breath_prelight.png";

export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <main className="page">
      {visible && <img src={img} alt="The First Breath" className="art" />}
      <button onClick={() => setVisible(!visible)}>Toggle</button>
    </main>
  );
}
