import React, { useContext, useEffect, useRef } from "react";
import BasketProduct from "./pages/basketPage/components/basketProduct";
import EmptyBasket from "./pages/basketPage/components/emptyBasket";
import { FavotiteContext } from "./context/favoriteContext";
import { BasketContext } from "./context/basketContext";
import { ModalContext } from "./context/modalContext";

function BasketPage() {
  const modalRef = useRef();
  const { basket } = useContext(BasketContext);
  // console.log(basket);

  const { openBasket, setOpenBasket } = useContext(ModalContext);

  useEffect(() => {
    const handleCancel = event => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setOpenBasket(false);
      }
    };

    document.addEventListener("mousedown", handleCancel);

    return () => {
      document.removeEventListener("mousedown", handleCancel);
    };
  }, [setOpenBasket]);

  if (!openBasket) {
    return null;
  }

  return (
    <div className="modal">
      <div className="modal_wrap" ref={modalRef}>
        {basket.length > 0 ? <BasketProduct /> : <EmptyBasket />}
      </div>
    </div>
  );
}

export default BasketPage;
