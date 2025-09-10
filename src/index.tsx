import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";
import * as React from "react";

// This adoption of HTMLElement is from looking at the base project for: https://claritydev.net/blog/tic-tac-toe-typescript-react-hooks
const root = createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);