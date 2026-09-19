import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "@/App";
import { FranqueadoPage } from "@/pages/FranqueadoPage";
import { HomePage } from "@/pages/HomePage";
import { PrivacidadePage } from "@/pages/PrivacidadePage";
import { SobrePage } from "@/pages/SobrePage";
import { TermosPage } from "@/pages/TermosPage";
import "@/styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="sobre" element={<SobrePage />} />
          <Route path="franqueado" element={<FranqueadoPage />} />
          <Route path="privacidade" element={<PrivacidadePage />} />
          <Route path="termos" element={<TermosPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
