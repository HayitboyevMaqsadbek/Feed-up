import React, { useContext } from "react";
import Header from "./components/Header/header";
import { ModalContext } from "./context/modalContext";
import Modal from "./Modal";
import BasketPage from ".";
import { Route, Routes } from "react-router-dom";
import { routes } from "./constants/routes";
import Profil from "./Profil";

function App() {
  const { openModal, openBasket } = useContext(ModalContext);

  return (
    <>
      <Header />
      <Modal />
      <BasketPage />
      <Profil />
      {
        <Routes>
          {routes.map(item => (
            <Route element={item.element} key={item.id} path={item.path} />
          ))}
        </Routes>
      }
    </>
  );
}

export default App;
