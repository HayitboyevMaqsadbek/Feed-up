import React from "react";

export default function OlmazorMap() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/feed_up/174145358050/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 0 }}
      >
        Feed Up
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
        title="Yandex Map — Feed Up"
        src="https://yandex.uz/map-widget/v1/?ll=69.236994%2C41.351567&mode=search&oid=174145358050&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.3"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
      />
    </div>
  );
}
