import React from "react";

const SputnikMap = () => {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/org/138726214587/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: 0,
        }}
      >
        Feed Up
      </a>
      <iframe
        src="https://yandex.uz/map-widget/v1/?ll=69.210862%2C41.200694&mode=search&oid=138726214587&ol=biz&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=16.63"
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

export default SputnikMap;
