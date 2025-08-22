import React from "react";
import Close from "../../../assets/icon/close";
import EmptyLogo from "../../../assets/icon/emptyLogo";
import { Link } from "react-router-dom";

function EmptySaved() {
  return (
    <div className="container">
      <div className="empty_wrap">
        <div className="empty_top">
          <Link to={"/"}>
            <button className="glavni">glavni</button>
          </Link>
          <h1 className="empty_top-title">Корзина</h1>
        </div>
        <div className="empty_center">
          <div className="empty_center-logo">
            <EmptyLogo />
          </div>
          <span className="empty_center-title">
            Ваши избранные блюда пока пусты...
          </span>
          <span className="empty_center-text">
            Добавьте сюда ваши любимые блюда, чтобы всегда иметь быстрый доступ
            к ним и наслаждаться лучшими вкусами!
          </span>
        </div>
      </div>
    </div>
  );
}

export default EmptySaved;
