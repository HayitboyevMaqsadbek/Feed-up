// import { createContext, useState } from "react";

// export const BasketContext = createContext();

// export function BasketProvider({ children }) {
//   let localeInitatial = localStorage.getItem("basket")
//     ? JSON?.parse(localStorage?.getItem("basket"))
//     : [];

//   const [basket, setBasket] = useState(localeInitatial);

//   function setLocaleBasket(data) {
//     localStorage.setItem("basket", JSON?.stringify(data));
//     setBasket(data);
//   }

//   function addBasket(data) {
//     if (basket.some(item => item.id === data.id)) {
//       setLocaleBasket(
//         basket.map(item =>
//           item.id === data.id ? { ...item, qty: item.qty + 1 } : item
//         )
//       );
//     } else {
//       setLocaleBasket([...basket, { ...data, qty: 1 }]);
//     }
//   }

//   function incrementItem(data) {
//     setLocaleBasket(
//       basket.map(item =>
//         item.id === data.id ? { ...item, qty: item.qty + 1 } : item
//       )
//     );
//   }

//   function decrementItem(data) {
//     setLocaleBasket(
//       basket.map(item =>
//         item.id === data.id
//           ? { ...item, qty: item.qty === 1 ? 1 : item.qty - 1 }
//           : item
//       )
//     );
//   }

//   function deleteItem(id) {
//     const updataBasket = basket.filter(item => item.id !== id);
//     setLocaleBasket(updataBasket);
//   }

//   return (
//     <BasketContext.Provider
//       value={{
//         basket,
//         setBasket,
//         addBasket,
//         decrementItem,
//         incrementItem,
//         deleteItem,
//       }}
//     >
//       {children}
//     </BasketContext.Provider>
//   );
// }

import { createContext, useState } from "react";

export const BasketContext = createContext();

export function BasketProvider({ children }) {
  let storedBasket = localStorage.getItem("basket");

  let localeInitatial;
  try {
    localeInitatial = storedBasket ? JSON.parse(storedBasket) : [];
  } catch (error) {
    localeInitatial = [];
  }

  const [basket, setBasket] = useState(localeInitatial);

  function setLocaleBasket(data) {
    localStorage.setItem("basket", JSON.stringify(data));
    setBasket(data);
  }

  function addBasket(data) {
    if (basket.some(item => item.id === data.id)) {
      setLocaleBasket(
        basket.map(item =>
          item.id === data.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setLocaleBasket([...basket, { ...data, qty: 1 }]);
    }
  }

  function incrementItem(data) {
    setLocaleBasket(
      basket.map(item =>
        item.id === data.id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }

  function decrementItem(data) {
    setLocaleBasket(
      basket.map(item =>
        item.id === data.id
          ? { ...item, qty: item.qty === 1 ? 1 : item.qty - 1 }
          : item
      )
    );
  }

  function deleteItem(id) {
    const updataBasket = basket.filter(item => item.id !== id);
    setLocaleBasket(updataBasket);
  }

  return (
    <BasketContext.Provider
      value={{
        basket,
        setBasket,
        addBasket,
        decrementItem,
        incrementItem,
        deleteItem,
      }}
    >
      {children}
    </BasketContext.Provider>
  );
}
