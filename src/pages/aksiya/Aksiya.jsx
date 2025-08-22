import React from "react";
import EmptyLogo from "../../assets/icon/emptyLogo";
import { Link } from "react-router-dom";

function Aksiya() {
  return (
    <div className="container">
      <div className="empty_wrap">
        <div className="empty_top">
          <Link to={"/"}>
            <button className="glavni">glavni</button>
          </Link>
        </div>
          <h1 className="empty_top-title">Акции</h1>
        <div className="empty_center">
          <div className="empty_center-logo">
            <EmptyLogo />
          </div>
          <span className="empty_center-title">Пока не опубликовали акции</span>
          <span className="empty_center-text">
            Но скоро запустим мега акцию. Обязательно загляните!
          </span>
        </div>
      </div>
    </div>
  );
}

export default Aksiya;
