import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";

function Contacts() {
  const [userInfo, setUserInfo] = useState([]);

  const getUserInfo = () => {
    API.get(urls.users.get).then(res => {
      setUserInfo(res.data);
    });
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  return (
    <div className="container">
      <div className="contacts">
        <div className="contacts_wrap">
          <div className="contacts_left-wrap">
            <div className="contacts_left">
              <h1 className="contacts_left-title">Связаться с нами </h1>
              <span className="contacts_left-subtitle">
                Мы всегда рады ответить на ваши вопросы, выслушать ваши
                предложения и помочь в решении любых вопросов.
              </span>
              <span className="contacts_left-text">
                Заполните форму ниже, и мы обязательно свяжемся с вами в
                кратчайшие сроки!
              </span>
            </div>
          </div>
          <div className="contacts_right">
            <input
              className="contacts_right-input"
              type="text"
              placeholder="Имя"
            />
            <input
              className="contacts_right-input"
              type="text"
              placeholder="Номер телефона"
              defaultValue={userInfo[0]?.phone_number}
            />
            <input
              className="contacts_right-input input"
              type="text"
              placeholder="Сообщения"
            />
            <button className="contacts_right-button">Отправить</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
