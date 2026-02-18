import { initThemeMode } from "flowbite-react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeInit } from "../.flowbite-react/init";
import "./index.css";
import {BrowserRouter} from "react-router";
import App from "@/App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeInit />
      <BrowserRouter>
          <App/>
      </BrowserRouter>
  </StrictMode>,
);

initThemeMode();
