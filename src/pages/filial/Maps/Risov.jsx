import React from "react";

export default function RisovMap() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/37493671093/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 0 }}
      >
        Feed Up - Рисовый
      </a>

      <a
        href="https://yandex.uz/maps/10335/tashkent/category/food_and_lunch_delivery/184108273/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 14 }}
      >
        Доставка еды и обедов в Ташкенте
      </a>

      <a
        href="https://yandex.uz/maps/10335/tashkent/category/restaurant/184106394/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 28 }}
      >
        Ресторан в Ташкенте
      </a>

      <iframe
        title="Yandex Map — Feed Up Рисовый"
        src="https://yandex.uz/map-widget/v1/?ll=69.309426%2C41.273013&mode=search&oid=37493671093&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
      />
    </div>
  );
}
