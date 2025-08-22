import React from "react";

function NukusMap() {
  return (
    <div>
      <div style={{ position: "relative", overflow: "hidden" }}>
        <a
          href="https://yandex.uz/maps/org/52021297134/?utm_medium=mapframe&utm_source=maps"
          style={{
            color: "#eee",
            fontSize: "12px",
            position: "absolute",
            top: "0px",
          }}
        >
          Feed Up - Нукус
        </a>
        <a
          href="https://yandex.uz/maps/10337/nukus/category/fast_food/184106386/?utm_medium=mapframe&utm_source=maps"
          style={{
            color: "#eee",
            fontSize: "12px",
            position: "absolute",
            top: "14px",
          }}
        >
          Быстрое питание в Нукусе
        </a>
        <iframe
          src="https://yandex.uz/map-widget/v1/?ll=59.617422%2C42.457501&mode=search&oid=52021297134&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
          frameborder="1"
          allowfullscreen="true"
          style={{ position: "relative", width: "100%", height: "500px" }}
        ></iframe>
      </div>
    </div>
  );
}

export default NukusMap;
