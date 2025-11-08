import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PasswordProvider from "./context/context.jsx";
import { SavePassProvider } from "./context/savePassContext.jsx";
import App from "./App.jsx";
import SavePass from "./page/SavePass.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PasswordProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route
            path="/save"
            element={
              <SavePassProvider>
                <SavePass />
              </SavePassProvider>
            }
          />
        </Routes>
      </BrowserRouter>
    </PasswordProvider>
  </StrictMode>
);
