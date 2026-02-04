import React from "react"; // needed for JSX
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Tailwind styles imported here
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
