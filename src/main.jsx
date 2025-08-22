import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./assets/scss/Main.scss";
import { ModalProvider } from "./context/modalContext.jsx";
import { FavoriteProvider } from "./context/favoriteContext.jsx";
import { BasketProvider } from "./context/basketContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BasketProvider>
      <FavoriteProvider>
        <ModalProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ModalProvider>
      </FavoriteProvider>
  </BasketProvider>
);
