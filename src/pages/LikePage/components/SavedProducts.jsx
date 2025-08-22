import React, { useContext, useEffect, useState } from "react";

import { API } from "../../../API";
import { urls } from "../../../constants/urls";
import { FavotiteContext } from "../../../context/favoriteContext";
import RedIcon from "../../../assets/icon/redIcon";
import Like from "../../../assets/icon/like";
import { Link } from "react-router-dom";
import { ModalContext } from "../../../context/modalContext";

function SavedProducts() {
  const { openModal, setOpenModal, setProductId } = useContext(ModalContext);

  const [product, setProduct] = useState([]);

  function getProduct() {
    API.get(`${urls.products.get}`).then(res => {
      setProduct(res.data);
    });
  }

  useEffect(() => {
    getProduct();
  }, []);

  const handleOpenModal = (id, item) => {
    setOpenModal(true);
    setProductId(id);
  };

  const handleFavorite = data => {
    addSaved(data);
  };
  const { saved, addSaved } = useContext(FavotiteContext);

  return (
    <div className="container">
      <div className="allll">
        <Link to={"/"}>
          <button className="glavni">glavni</button>
        </Link>
        <h1 className="likePage_text">Избранные</h1>
      </div>

      <div className="card_wrap">
        {saved.map(item => (
          <div className="card_item" key={item.id}>
            <button onClick={() => handleFavorite(item)}>
              {saved?.some(i => i.id === item.id) ? <RedIcon /> : <Like />}
            </button>
            <div className="card_item-all">
              <button onClick={() => handleOpenModal(item.id, item)}>
                <img className="card_item-img" src={item.image} alt="" />
              </button>
            </div>
            <div className="card_item-bottom">
              <span>{item.name}</span>
              <div className="card_item-bottom_btn" 
              >
                <span>{item.price.toLocaleString()} so'm</span>
                <button
                  onClick={() => handleOpenModal(item.id, item)}
                  className="card_item-bottom_button"
                >
                  Добавить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedProducts;
