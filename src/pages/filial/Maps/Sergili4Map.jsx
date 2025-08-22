import React from "react";

export default function Sergili4Map() {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/109796983807/?utm_medium=mapframe&utm_source=maps"
        style={{ color: "#eee", fontSize: 12, position: "absolute", top: 0 }}
      >
        Feed Up
      </a>

      <iframe
        title="Yandex Map — Feed Up"
        src="https://yandex.uz/map-widget/v1/?ll=69.212983%2C41.214072&mode=search&oid=109796983807&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
      ></iframe>
    </div>
  );
}
