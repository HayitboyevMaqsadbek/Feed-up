import React from "react";

const SityMap = () => {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/20428095989/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: "0px",
        }}
      >
        Feed Up
      </a>
      <a
        href="https://yandex.uz/maps/10335/tashkent/category/food_and_lunch_delivery/184108273/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: "14px",
        }}
      >
        Доставка еды и обедов в Ташкенте
      </a>
      <a
        href="https://yandex.uz/maps/10335/tashkent/category/restaurant/184106394/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: "28px",
        }}
      >
        Ресторан в Ташкенте
      </a>
      <iframe
        src="https://yandex.uz/map-widget/v1/?ll=69.245448%2C41.303375&mode=search&oid=20428095989&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
        title="Yandex Map"
      ></iframe>
    </div>
  );
};

export default SityMap;
