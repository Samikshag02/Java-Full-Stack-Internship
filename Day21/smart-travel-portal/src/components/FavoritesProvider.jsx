import { useState, useEffect } from "react";

import { FavoritesContext } from "../hooks/useFavorites";

function FavoritesProvider({ children }) {

  // Retrieve saved favorites from localStorage

  const [favorites, setFavorites] = useState(() => {

    try {

      const saved = localStorage.getItem("travelFavorites");

      const data = saved ? JSON.parse(saved) : [];

      return Array.isArray(data) ? data : [];

    } catch {

      return [];

    }

  });

  // Save favorites whenever state changes

  useEffect(() => {

    try {

      localStorage.setItem(
        "travelFavorites",
        JSON.stringify(favorites)
      );

    } catch (error) {

      console.error("Unable to save favorites:", error);

    }

  }, [favorites]);

  // Add or remove a destination

  function toggleFavorite(id) {

    setFavorites((previous) =>

      previous.includes(id)

        ? previous.filter((item) => item !== id)

        : [...previous, id]

    );

  }

  // Check whether a destination is saved

  function isFavorite(id) {

    return favorites.includes(id);

  }

  return (

    <FavoritesContext.Provider

      value={{
        favorites,
        toggleFavorite,
        isFavorite
      }}

    >

      {children}

    </FavoritesContext.Provider>

  );

}

export default FavoritesProvider;