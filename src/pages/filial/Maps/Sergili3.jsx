import React from "react";

export default function Sergili3Map() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/47844424483/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 0 }}
      >
        Feed up
      </a>

      <a
        href="https://yandex.uz/maps/10335/tashkent/category/fast_food/184106386/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 14 }}
      >
        Быстрое питание в Ташкенте
      </a>

      <a
        href="https://yandex.uz/maps/10335/tashkent/category/restaurant/184106394/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 28 }}
      >
        Ресторан в Ташкенте
      </a>

      <iframe
        title="Yandex Map — Feed up"
        src="https://yandex.uz/map-widget/v1/?ll=69.215588%2C41.225651&mode=search&oid=47844424483&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
      />
    </div>
  );
}
