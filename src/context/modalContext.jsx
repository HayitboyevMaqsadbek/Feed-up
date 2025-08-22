import { createContext, useState } from "react";

export const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [openModal, setOpenModal] = useState(false);
  const [productId, setProductId] = useState(null);
  const [openBasket, setOpenBasket] = useState(false);
  const [openProfil, setOpenProfil] = useState(false);
  
  // const [openEmptyBasket, setOpenEmptyBasket] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        openModal,
        setOpenModal,
        setProductId,
        productId,
        openBasket,
        // openEmptyBasket,
        setOpenBasket,
        // setOpenEmptyBasket,
        openProfil,
        setOpenProfil,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};
