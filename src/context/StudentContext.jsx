
import { createContext, useState } from "react";

// Create Student Context
export const StudentContext = createContext();

// Context Provider
export const StudentProvider = ({ children }) => {

  const [favourites, setFavourites] = useState([]);

  // Add student to favourites
  const addToFavourite = (student) => {
    setFavourites((prevFavourites) => {
      const alreadyExists = prevFavourites.some(
        (item) => item.id === student.id
      );

      if (alreadyExists) {
        return prevFavourites;
      }

      return [...prevFavourites, student];
    });
  };

  // Remove student from favourites
  const removeFromFavourite = (id) => {
    setFavourites((prevFavourites) =>
      prevFavourites.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addToFavourite,
        removeFromFavourite
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
