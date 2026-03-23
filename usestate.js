import { useState } from "react";

function App() {
  const [text, setText] = useState("Hello"); // text = "Hello"

  return (
    <div>
      <h1>{text}</h1>        {/* Shows current state */}
      <button onClick={() => setText("Hi there!")}>Change Text</button>
    </div>
  );
}

export default App;