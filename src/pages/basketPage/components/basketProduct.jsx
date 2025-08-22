import React, { useContext, useEffect, useState } from "react";
import Close from "../../../assets/icon/close";
import { ModalContext } from "../../../context/modalContext";
import { BasketContext } from "../../../context/basketContext";
import DeleteIcon from "../../../assets/icon/delete";
import { Link } from "react-router-dom";

function BasketProduct() {
  const { setOpenBasket } = useContext(ModalContext);
  const [productCount, setProductCount] = useState(1);
  const { basket, setBasket, decrementItem, incrementItem, deleteItem } =
    useContext(BasketContext);

  // const handleIncrementCount = data => {
  //   incrementItem(data);
  // };

  const getQty = id => basket.find(item => item.id === id).qty || 0;

  const handleDecrementCount = data => {
    const Qty = getQty(data.id);
    if (Qty === 1) {
      deleteItem(data.id);
    } else {
      decrementItem(data);
    }
  };

  let allPrice = 0;

  basket.map(i => {
    allPrice += i?.price * i?.qty;
  });

  const cleaerBasket = () => {
    setBasket([]);
    localStorage.removeItem("basket");
  };

  const priceItem = () => {
    basket.map(item => item.price + item.price);
  };

  return (
    <div className="basket_product-wrap">
      <div className="basket_product-top">
        <h1 className="basket_product_top-title">Корзина</h1>
        <div
          className="basket_product-top_close"
          onClick={() => setOpenBasket()}
        >
          <Close />
        </div>
      </div>
      <div className="basket_product-center">
        {basket.map(item => (
          <div className="basket_product-center_wrap" key={item}>
            <div className="basket_product-center_left">
              <img
                className="basket_product-center_img"
                src={item?.image}
                alt=""
              />
              <span className="basket_product-center-name">{item?.name}</span>
            </div>
            <div className="incdec">
              <div
                className="increment"
                onClick={() => handleDecrementCount(item)}
              >
                -
              </div>
              <div className="num">{item?.qty}</div>
              <div className="decrement" onClick={() => incrementItem(item)}>
                +
              </div>
            </div>
            <span className="basket_product-center_sum">
              {(item.qty * item.price).toLocaleString()}
            </span>
          </div>
        ))}
        <div className="basket_product-center_sum-bottom">
          <div
            className="basket_product-center_sum-bottom-left"
            onClick={cleaerBasket}
          >
            <DeleteIcon />
            <span className="basket_delete-text">Очистить корзину</span>
          </div>
          <div className="basket_product-center_sum-bottom-right">
            <div className="bottom-right_top">
              <p className="all_price-text">Сумма заказа</p>
              <p className="all_price-count">{allPrice.toLocaleString()}</p>
            </div>
            <div className="bottom-right_center">
              <p className="bottom-right_center-text">Стоимость доставки</p>
              <p className="bottom-right_center-sum">0</p>
            </div>
            <Link className="linkkk" to={"/checkout"}>
              <button className="bottom-right_bottom">
                <p className="bottom_text">Оформить заказ</p>
                <p className="bottom_sum">{allPrice.toLocaleString()}</p>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasketProduct;
