import React, { useContext, useEffect, useState } from "react";
import SavedProducts from "./components/SavedProducts";
import EmptySaved from "./components/EmptySaved";
import { FavotiteContext } from "../../context/favoriteContext";

function LikePage() {
  const { saved } = useContext(FavotiteContext);

  return (
    <div className="container">
      <div className="saved__products">
        {/* <h1 className="saved__products-title">Sevimlilar yo'q</h1> */}
        {saved.length > 0 ? <SavedProducts/> : <EmptySaved />}
      </div>
    </div>
  );
}

export default LikePage;
