import React from "react";

const UrganchMap = () => {
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <a
        href="https://yandex.uz/maps/21105/urgench/?utm_medium=mapframe&utm_source=maps"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: 0,
        }}
      >
        Ургенч
      </a>
      <a
        href="https://yandex.uz/maps/21105/urgench/search/feed%20up/?ll=60.621255%2C41.557822&sctx=ZAAAAAgBEAAaKAoSCWqg%2BZy7Y05AEYj2sYLfvERAEhIJzQaZZOQsrD8RfqoKDcSymT8iBgABAgMEBSgKOABA8aQBSAFqAnV6nQHNzMw9oAEAqAEAvQGEi%2B%2F9wgEGyd6p%2FqADggIHZmVlZCB1cIoCAJICAJoCDGRlc2t0b3AtbWFwcw%3D%3D&sll=60.621255%2C41.557822&sspn=0.028684%2C0.013064&utm_campaign=desktop&utm_medium=mapframe&utm_source=maps&z=15.34"
        style={{
          color: "#eee",
          fontSize: "12px",
          position: "absolute",
          top: "14px",
        }}
      >
        Яндекс Карты
      </a>
      <iframe
        src="https://yandex.uz/map-widget/v1/profile?ll=60.621255%2C41.557822&mode=search&sctx=ZAAAAAgBEAAaKAoSCWqg%2BZy7Y05AEYj2sYLfvERAEhIJzQaZZOQsrD8RfqoKDcSymT8iBgABAgMEBSgKOABA8aQBSAFqAnV6nQHNzMw9oAEAqAEAvQGEi%2B%2F9wgEGyd6p%2FqADggIHZmVlZCB1cIoCAJICAJoCDGRlc2t0b3AtbWFwcw%3D%3D&sll=60.621255%2C41.557822&sspn=0.028684%2C0.013064&text=feed%20up&utm_campaign=desktop&utm_medium=search&utm_source=maps&z=15.34"
        width="100%"
        height="500px"
        frameBorder="1"
        allowFullScreen={true}
        style={{ position: "relative" }}
        title="Yandex Map"
      ></iframe>
    </div>
  );
};

export default UrganchMap;
