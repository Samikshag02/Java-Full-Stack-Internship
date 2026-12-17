import { useState, useEffect } from "react";

function useFavorites() {

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("travelFavorites");
      const data = saved ? JSON.parse(saved) : [];

      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "travelFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function toggleFavorite(id) {

    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
}

export default useFavorites;