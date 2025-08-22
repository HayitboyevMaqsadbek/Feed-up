import React, { useEffect, useState } from "react";
import { API } from "../../API";
import { urls } from "../../constants/urls";
import UchtepaMap from "./Maps/UchtepaMap";
import UrganchMap from "./Maps/UrganchMap";
import NukusMap from "./Maps/NukusMap";
import OlmazorMap from "./Maps/Olmazor";
import RisovMap from "./Maps/Risov";
import Sergili3Map from "./Maps/Sergili3";
import Sergili4Map from "./Maps/Sergili4Map";
import SeulMap from "./Maps/SeulMap";
import SputnikMap from "./Maps/SputnikMap";
import SityMap from "./Maps/SityMap";

const mapComponent = {
  urganch: UrganchMap,
  nukus: NukusMap,
  uchtepa: UchtepaMap,
  olmazor: OlmazorMap,
  risov: RisovMap,
  sergili3: Sergili3Map,
  sergili4: Sergili4Map,
  seul: SeulMap,
  sputnik: SputnikMap,
  siti: SityMap,
};

function Filial() {
  let localeMap = localStorage.getItem("activeMap")
    ? JSON.parse(localStorage.getItem("activeMap"))
    : "urganch";

  const [activeMap, setActiveMap] = useState(localeMap);
  const [map, setMap] = useState([]);

  function getProduct() {
    API.get(`${urls.maps.get}`).then(res => {
      setMap(res.data);
    });
  }

  const handleClickMap = data => {
    localStorage.setItem("activeMap", JSON.stringify(data));
    setActiveMap(data);
  };

  console.log(activeMap);

  useEffect(() => {
    getProduct();
  }, []);

  const ActiveMapComponent = mapComponent[activeMap] || null;

  return (
    <div className="container">
      <div className="branches">
        <h1 className="branches_title">Филиалы</h1>
        <div className="branches_wrap">
          <div className="branches_left">
            {map.map(item => (
              <div
                key={item.id}
                className="branches_name"
                onClick={() => handleClickMap(item.filialName)}
              >
                <h3 className="branches_num">{item.filialTitle}</h3>
                <span className="branches_text">{item.filialSubtitle}</span>
              </div>
            ))}
          </div>
          <div className="branches_right">
            <ActiveMapComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filial;
