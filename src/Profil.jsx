import React, { useContext, useEffect, useRef, useState } from "react";
import { ModalContext } from "./context/modalContext";
import Close from "./assets/icon/close";
import { Button, Form, Input, InputNumber, message } from "antd";
import { MaskedInput } from "antd-mask-input";
import { Link, useNavigate } from "react-router-dom";
import { API } from "./API";
import { urls } from "./constants/urls";

function Profil() {
  const navigate = useNavigate();
  const { openProfil, setOpenProfil } = useContext(ModalContext);

  const modalRef = useRef();

  useEffect(() => {
    const handleCancel = event => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setOpenProfil(false);
      }
    };
    document.addEventListener("mousedown", handleCancel);

    return () => {
      document.removeEventListener("mousedown", handleCancel);
    };
  }, [setOpenProfil]);

  const onFinish = values => {
    const phone = values?.phone_number || "";
    if (phone.length < 17) {
      message.warning("Iltimos telefon raqamni to'liq kiriting");
      return;
    } else {
      const payload = {
        ...values,
        birthday: null,
        name: null,
        gender: null,
      };
      API.post(urls.users.post, payload).then(res => {
        navigate("/checkout");
        setOpenProfil(false);
      });
      // localStorage.setItem("phone", JSON.stringify(payload));
    }
  };

  if (!openProfil) return null;

  return (
    <div className="profile_modal">
      <div className="profile_modal-wrap" ref={modalRef}>
        <div className="profile_modal-top">
          <h1 className="profile_modal-top_title">Вход на сайт</h1>
          <div className="profile_close" onClick={() => setOpenProfil()}>
            <Close />
          </div>
        </div>
        <div className="profile_modal-center">
          <Form
            className="form"
            layout="vertical"
            // onFinishFailed={onFinishFailed}
            onFinish={onFinish}
          >
            <Form.Item
              name="phone_number"
              rules={[
                {
                  required: true,
                  message: "Telefon raqamingizni kiriting",
                },
                {
                  pattern: /^\+998\(\d{2}\)\d{3}-\d{2}-\d{2}$/,
                  message: "Telefon raqamni to'liq kiriting",
                },
              ]}
              className="form_item"
              label="Номер телефона"
            >
              <MaskedInput
                className="profile_input"
                mask={"+998(00)000-00-00"}
              />
            </Form.Item>
            <Form.Item>
              <Button htmlType="submit" className="profile_btn">
                Далее
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default Profil;
