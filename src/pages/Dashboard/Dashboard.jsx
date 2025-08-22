import React, { useContext, useEffect, useState } from "react";
import RedIcon from "../../assets/icon/redIcon";
import Like from "../../assets/icon/like";
import { API } from "../../API";
import { urls } from "../../constants/urls";
import { FavotiteContext } from "../../context/favoriteContext";
import { ModalContext } from "../../context/modalContext";
// import Header from "../Header/header";
// import { API } from "../../API";
// import { urls } from "../../constants/urls";
// import Modal from "../../Modal";
// import { ModalContext } from "../../context/modalContext";
// import { FavotiteContext } from "../../context/favoriteContext";
// import Like from "../../assets/icon/like";
// import RedIcon from "../../assets/icon/redIcon";

function Dashboard() {
  const { openModal, setOpenModal, setProductId } = useContext(ModalContext);
  //   const [productId, setProductId] = useState(null);
  const [product, setProduct] = useState([]);

  const { saved, addSaved, setLocalSaved } = useContext(FavotiteContext);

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

  return (
    <>
      <div className="container">
        <div className="card">
          <div className="line">
            <div className="hr"></div>
            <h1>Комбо</h1>
            <div className="hr1"></div>
          </div>
          <div className="card_wrap">
            {product.map(item => (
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
                  <div className="card_item-bottom_btn">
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
      </div>
    </>
  );
}

export default Dashboard;
