import * as React from "react";
import * as ReactDOM from "react-dom/client";

console.log("✅ ui.tsx executing");

function App() {
  return (
    <h2 style={{ fontFamily: "sans-serif", padding: 12 }}>
      🎉 React UI works in Figma!
    </h2>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<App />);
