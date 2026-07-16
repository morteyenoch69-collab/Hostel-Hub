import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface FavoriteContextType {
  favorites: string[];
  addFavorite: (hostelId: string) => void;
  removeFavorite: (hostelId: string) => void;
  isFavorite: (hostelId: string) => boolean;
  toggleFavorite: (hostelId: string) => void;
}

const FavoriteContext = createContext<FavoriteContextType | undefined>(undefined);

export const FavoriteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);

  const addFavorite = useCallback((hostelId: string) => {
    setFavorites((prev) => [...new Set([...prev, hostelId])]);
  }, []);

  const removeFavorite = useCallback((hostelId: string) => {
    setFavorites((prev) => prev.filter((id) => id !== hostelId));
  }, []);

  const isFavorite = useCallback(
    (hostelId: string) => favorites.includes(hostelId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (hostelId: string) => {
      if (isFavorite(hostelId)) {
        removeFavorite(hostelId);
      } else {
        addFavorite(hostelId);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const value: FavoriteContextType = {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    toggleFavorite,
  };

  return (
    <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>
  );
};

export const useFavorite = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error('useFavorite must be used within a FavoriteProvider');
  }
  return context;
};