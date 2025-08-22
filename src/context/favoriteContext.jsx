import { createContext, useState } from "react";

export const FavotiteContext = createContext(null);

export function FavoriteProvider({ children }) {
  let localeInitatial = localStorage.getItem("favorites")
    ? JSON.parse(localStorage.getItem("favorites"))
    : [];

  const [saved, setSaved] = useState(localeInitatial);

  function setLocalSaved(data) {
    localStorage.setItem("favorites", JSON.stringify(data));
    setSaved(data);
  }
  function addSaved(data) {
    if (saved.some(item => item.id == data.id)) {
      setLocalSaved(saved?.filter(i => i.id !== data.id));
    } else {
      setLocalSaved([...saved, data]);
    }
  }

  function incrementItem(data) {
    setLocalSaved(
      saved.map(item =>
        item.id == data.id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }

  function decrementItem(data) {
    setLocalSaved(
      saved.map(item =>
        item.id === data.id
          ? { ...item, qty: item.qty === 1 ? 1 : item.qty - 1 }
          : item
      )
    );
  }

  return (
    <FavotiteContext.Provider
      value={{
        saved,
        setSaved,
        decrementItem,
        incrementItem,
        setLocalSaved,
        addSaved,
      }}
    >
      {children}
    </FavotiteContext.Provider>
  );
}
