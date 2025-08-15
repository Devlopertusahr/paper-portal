import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// Create a root using React 18's createRoot method
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />  {/* App already wrapped in BrowserRouter */}
  </React.StrictMode>
);
