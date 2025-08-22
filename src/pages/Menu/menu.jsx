import React, { useEffect, useState, useRef } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";

function Menu() {
  const [products, setProducts] = useState([]);
  const [types, setTypes] = useState([]);
  const [activeType, setActiveType] = useState(null);
  const sectionsRef = useRef({});

  useEffect(() => {
    API.get(urls.products.get).then(res => setProducts(res.data));
    API.get(urls.types.get).then(res => setTypes(res.data));
  }, []);

  // ID generator
  const getSectionId = typeStr =>
    `sec-${typeStr.toString().trim().toLowerCase().replace(/\s+/g, "-")}`;

  // Click → scroll
  const scrollToType = typeStr => {
    const el = document.getElementById(getSectionId(typeStr));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveType(typeStr);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const type = entry.target.getAttribute("data-type");
            setActiveType(type);
          }
        });
      },
      {
        rootMargin: "-100px 0px -10% 0px", // pastdan ham ozgina joy qoldiramiz
        threshold: .1,
      }
    );

    Object.values(sectionsRef.current).forEach(sec => {
      if (sec) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, [types]);

  return (
    <div className="container">
      <div className="menu">
        <div className="menu_wrap">
          {/* Chap menyu */}
          <div className="menu_left">
            <h1 className="title">Меню</h1>
            <div className="menu_nav">
              {types.map(t => (
                <button
                  key={t.id}
                  className={`menu_nav-item ${
                    activeType === t.type ? "active" : ""
                  }`}
                  onClick={() => scrollToType(t.type)}
                >
                  {t.typeName}
                </button>
              ))}
            </div>
          </div>

          {/* O‘ng taraf */}
          <div className="menu_right">
            {types.map(t => {
              const items = products.filter(p => p.type === t.type);
              if (!items.length) return null;

              return (
                <section
                  key={t.id}
                  id={getSectionId(t.type)}
                  className="menu_section"
                  data-type={t.type}
                  ref={el => (sectionsRef.current[t.type] = el)}
                >
                  <h2 className="menu_section-title">{t.typeName}</h2>
                  <div className="menu_cards">
                    {items.map(item => (
                      <div key={item.id} className="card_item">
                        <div className="card_item-all">
                          <img
                            className="card_item-img"
                            src={item.image}
                            alt={item.name}
                          />
                        </div>
                        <div className="card_item-bottom">
                          <span>{item.name}</span>
                          <div className="card_item-bottom_btn">
                            <span>{item.price.toLocaleString()} so'm</span>
                            <button className="card_item-bottom_button">
                              Добавить
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Menu;
