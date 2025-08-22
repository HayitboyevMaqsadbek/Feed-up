import React from "react";

const SeulMap = () => {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/135153061683/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: 0,
        }}
      >
        Feed Up
      </a>
      <a
        href="https://yandex.uz/maps/10335/tashkent/category/fast_food/184106386/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: "14px",
        }}
      >
        Быстрое питание в Ташкенте
      </a>
      <iframe
        src="https://yandex.uz/map-widget/v1/?indoorLevel=1&ll=69.248044%2C41.299540&mode=search&oid=135153061683&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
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

export default SeulMap;
