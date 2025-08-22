import { Button, Form, Input } from "antd";
import { MaskedInput } from "antd-mask-input";
import React from "react";

function CheckOut() {
  const onFinish = values => {
    const phone = values?.phone_number || "";
    if (phone.length < 17) {
      message.warning("Iltimos Ismingizni kiriting ! ");
      return;
    } else {
      navigate("/checkout");
      setOpenProfil(false);
      const payload = {
        ...values,
        birthday: null,
        name: null,
        gender: null,
      };
      localStorage.setItem("name", JSON.stringify(payload));
    }
  };

  return (
    <div className="container">
      <div className="chekout">
        <div className="checkout_wrap">
          <div className="checkout_left">
            <h1 className="chekout_title">Доставка</h1>
            <div className="checkout_left-center">
              <h1 className="checkout_left-title">Контакты</h1>
              <div className="checkout_left-input">
                <Form
                  className="checkout_form"
                  layout="vertical"
                  // onFinishFailed={onFinishFailed}
                  onFinish={onFinish}
                >
                  <Form.Item
                    name="name"
                    rules={[
                      {
                        required: true,
                        message: "Isingizni kiriting ! ",
                      },
                      // {
                      //   pattern: /^\+998\(\d{2}\)\d{3}-\d{2}-\d{2}$/,
                      //   message: "Telefon raqamni to'liq kiriting",
                      // },
                    ]}
                    className="form_item"
                    label="Имя"
                  >
                    <Input
                      className="profile_input"
                      placeholder="Ismingizni kiriting"
                    />
                  </Form.Item>
                  <div className="form_item-wrap">
                    <Form.Item
                      name="phone_numberr q"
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

                    <Form.Item
                      name="phone_number q"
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
                      label="Второй номер телефона"
                    >
                      <MaskedInput
                        className="profile_input"
                        mask={"+998(00)000-00-00"}
                      />
                    </Form.Item>
                  </div>
                </Form>
              </div>
              <div className="checkout_adress">
                <Form.Item
                  name="phone_number q"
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
                  label="Второй номер телефона"
                >
                  <MaskedInput
                    className="profile_input"
                    mask={"+998(00)000-00-00"}
                  />
                </Form.Item>
                <Form
                  className="checkout_form"
                  layout="vertical"
                  // onFinishFailed={onFinishFailed}
                  onFinish={onFinish}
                >
                  <div className="form_item-wrap">
                    <Form.Item
                      name="dom"
                      rules={[
                        {
                          required: true,
                          message: "Дом ",
                        },
                        // {
                        //   pattern: /^\+998\(\d{2}\)\d{3}-\d{2}-\d{2}$/,
                        //   message: "Telefon raqamni to'liq kiriting",
                        // },
                      ]}
                      className="form_item"
                      label="Дом"
                    >
                      <Input className="profile_input" placeholder="Дом" />
                    </Form.Item>
                    <Form.Item
                      name="phone_numberr q"
                      rules={[
                        {
                          required: true,
                          message: "Подъезд",
                        },
                      ]}
                      className="form_item"
                      label="Подъезд"
                    >
                      <MaskedInput className="profile_input" mask={"Подъезд"} />
                    </Form.Item>

                    <Form.Item
                      name="phone_number q"
                      rules={[
                        {
                          required: true,
                          message: "Этаж",
                        },
                      ]}
                      className="form_item"
                      label="Этаж"
                    >
                      <MaskedInput className="profile_input" mask={"Этаж"} />
                    </Form.Item>
                    <Form.Item
                      name="phone_number q"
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
                      label="Второй номер телефона"
                    >
                      <MaskedInput
                        className="profile_input"
                        mask={"+998(00)000-00-00"}
                      />
                    </Form.Item>
              
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckOut;
