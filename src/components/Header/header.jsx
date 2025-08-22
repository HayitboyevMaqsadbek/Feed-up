import React, { useContext } from "react";
import Search from "../../assets/icon/search";
import BasketIcon from "../../assets/icon/basketIcon";
import Like from "../../assets/icon/like";
import Globus from "../../assets/icon/globus";
import RegisterIcon from "../../assets/icon/registerIcon";
import Moon from "../../assets/icon/moon";
import { ModalContext } from "../../context/modalContext";
import { Link } from "react-router-dom";
import Profil from "../../Profil";
import Logo from "../../assets/icon/logo";

function Header() {
  const { openBasket, setOpenBasket, openProfil, setOpenProfil } =
    useContext(ModalContext);

  const HandleEmptyModal = item => {
    setOpenBasket(true);
  };

  const HandleEmptyProfil = () => {
    setOpenProfil(true);
  };
  // console.log(openBasket);

  return (
    <div className="wrap">
      <div className="container">
        <div className="header">
          <div className="header_wrap">
            <div className="header_left">
              <Link to={"/"}>
                <Logo />
              </Link>
              <div className="header_left-nav">
                <Link className="linkkk" to={"/about"}>
                  <span className="header_left-lifnk">О нас</span>
                </Link>
                <Link className="linkkk" to={"/menu"}>
                  <span className="header_left-link">Меню</span>
                </Link>
                <Link className="linkkk" to={"/aksiya"}>
                  <span className="header_left-link">Акции</span>
                </Link>
                <Link className="linkkk" to={"/branches"}>
                  <span className="header_left-link">Филиалы</span>
                </Link>
                <Link className="linkkk" to={"contacts"}>
                  <span className="header_left-link">Контакты</span>
                </Link>
              </div>
            </div>
            <div className="header_right">
              <button className="header_right-btn">Тип заказа</button>
              <div className="header_right-tel">
                <h2 className="header_right-tel_phone">+998 71 200 22 11</h2>
                <span className="header_right-tel_text">
                  Ежедневно с 09:00 до 02:00
                </span>
              </div>
              <div className="header_right-icon">
                <div className="header_right-icon_btn">
                  <Search />
                </div>
                <div
                  onClick={() => HandleEmptyModal()}
                  className="header_right-icon_btn"
                >
                  <BasketIcon />
                </div>
                <Link to={"/favorite"}>
                  <button className="header_right-icon_btn">
                    <Like />
                  </button>
                </Link>
                <div className="header_right-icon_btn">
                  <Globus />
                </div>
                <div
                  onClick={() => HandleEmptyProfil()}
                  className="header_right-icon_btn"
                >
                  <RegisterIcon />
                </div>
                <div className="header_right-icon_btn">
                  <Moon />
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div className="header_bottom">
            <div className="header_bottom-item">Комбо</div>
            <div className="header_bottom-item">Лаваш</div>
            <div className="header_bottom-item">Бургеры</div>
            <div className="header_bottom-item">Сендвич</div>
            <div className="header_bottom-item">Хот-дог</div>
            <div className="header_bottom-item">Донар</div>
            <div className="header_bottom-item">Салаты</div>
            <div className="header_bottom-item">Соус</div>
            <div className="header_bottom-item">Мафины</div>
            <div className="header_bottom-item">Кофе</div>
            <div className="header_bottom-item">Гарниры</div>
            <div className="header_bottom-item">Напитки</div>
            <div className="header_bottom-item">Дополнительно</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
