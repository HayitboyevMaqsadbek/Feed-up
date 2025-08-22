import React, { useContext, useEffect, useRef, useState } from "react";
import { ModalContext } from "./context/modalContext";
import { API } from "./API";
import { urls } from "./constants/urls";
import { FavotiteContext } from "./context/favoriteContext";
import { BasketContext } from "./context/basketContext";

function Modal() {
  const modalRef = useRef();
  const [product, setProduct] = useState([]);
  const [productCount, setProductCount] = useState(1);
  const { openModal, setOpenModal, productId } = useContext(ModalContext);
  const {
    saved,
    setSaved,
    decrementItem,
    incrementItem,
    setLocalSaved,
    addSaved,
  } = useContext(FavotiteContext);

  const { addBasket, basket } = useContext(BasketContext);

  const handleBasket = data => {
    addBasket(data);
    setOpenModal(false);
  };

  function getProduct() {
    if (productId) {
      API.get(`${urls.products.get}/${productId}`)
        .then(res => {
          setProduct(Array(res.data));
          console.log(res.data);
        })
        .catch(err => {
          console.error(err);
        });
    }
  }

  const incrementCount = () => {
    setProductCount(productCount + 1);
  };

  const decrementCount = () => {
    if (productCount === 1) {
      setProductCount(1);
    } else {
      setProductCount(productCount - 1);
    }
  };

  useEffect(() => {
      const handleCancel = event => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
          setOpenModal(false);
          setProductCount(1);
        }
      };

    document.addEventListener("mousedown", handleCancel);

    return () => {
      document.removeEventListener("mousedown", handleCancel);
    };
  }, [setOpenModal]);

  useEffect(() => {
    getProduct();
  }, [productId]);

  if (!openModal) return null;

  return (
    <div className="modal">
      <div className="modal_wrap" ref={modalRef}>
        {product?.map(item => (
          <div className="modal_all" key={item.id}>
            <div className="modal_img">
              <img className="modal_wrap-img" src={item.image} alt="img" />
            </div>
            <div className="modal_text">
              <span className="modal_text-name">{item.name}</span>
              <span className="modal_text-price">
                {(item.price * productCount)?.toLocaleString()}
              </span>
              <div className="incdec">
                <div className="increment" onClick={() => decrementCount()}>
                  -
                </div>
                <div className="num">{productCount}</div>
                <div className="decrement" onClick={() => incrementCount()}>
                  +
                </div>
                {basket.some(i => i.id === item.id) ? null : (
                  <button
                    className="modal_btn"
                    onClick={() => handleBasket(item)}
                  >
                    В корзину
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Modal;
