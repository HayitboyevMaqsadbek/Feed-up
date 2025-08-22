import React, { useEffect, useRef } from "react";

const YandexMap = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    const loadYandexMap = () => {
      window.ymaps.ready(() => {
        const map = new window.ymaps.Map(mapRef.current, {
          center: [41.311081, 69.240562], // Toshkent koordinatalari
          zoom: 10,
        });

        const placemark = new window.ymaps.Placemark([41.311081, 69.240562], {
          balloonContent: "Biz shu yerda joylashganmiz",
        });

        map.geoObjects.add(placemark);
      });
    };

    if (!window.ymaps) {
      const script = document.createElement("script");
      script.src =
        "https://api-maps.yandex.ru/2.1/?lang=ru_RU";
      script.type = "text/javascript";
      script.onload = loadYandexMap;
      document.body.appendChild(script);
    } else {
      loadYandexMap();
    }
  }, []);

  return (
    <div
      ref={mapRef}
      style={{ width: "100%", height: "500px", borderRadius: "10px" }}
    ></div>
  );
};

export default YandexMap;
