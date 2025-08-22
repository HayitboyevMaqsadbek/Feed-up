import React, { useContext } from "react";
import Close from "../../../assets/icon/close";
import { BasketContext } from "../../../context/basketContext";
import { ModalContext } from "../../../context/modalContext";
import EmptyLogo from "../../../assets/icon/emptyLogo";

function EmptyBasket() {
  const { setOpenBasket } = useContext(ModalContext);

  return (
    <div className="empty_wrap">
      <div className="empty_top">
        <h1 className="empty_top-title">Корзина</h1>
        <div className="empty_top-close" onClick={() => setOpenBasket()}>
          <Close  />
        </div>
      </div>
      <div className="empty_center">
        <div className="empty_center-logo">
          <EmptyLogo />
        </div>
        <span className="empty_center-title">Ваша корзина пока пуста</span>
        <span className="empty_center-text">Откройте для себя наши аппетитные блюда и добавьте в корзину, чтобы начать наслаждаться вкусом!</span>
      </div>
    </div>
  );
}

export default EmptyBasket;
