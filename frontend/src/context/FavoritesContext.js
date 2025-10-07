import React, { createContext, useContext, useReducer, useEffect } from 'react';

const FavoritesContext = createContext();

const initialState = {
  favorites: JSON.parse(localStorage.getItem('melodyflow_favorites') || '[]'),
  recentlyPlayed: JSON.parse(localStorage.getItem('melodyflow_recent') || '[]')
};

function favoritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVORITE':
      const songId = action.payload;
      const isFavorite = state.favorites.includes(songId);
      const newFavorites = isFavorite 
        ? state.favorites.filter(id => id !== songId)
        : [...state.favorites, songId];
      
      localStorage.setItem('melodyflow_favorites', JSON.stringify(newFavorites));
      return {
        ...state,
        favorites: newFavorites
      };
    
    case 'ADD_TO_RECENT':
      const song = action.payload;
      const newRecent = [song, ...state.recentlyPlayed.filter(s => s.id !== song.id)].slice(0, 10);
      localStorage.setItem('melodyflow_recent', JSON.stringify(newRecent));
      return {
        ...state,
        recentlyPlayed: newRecent
      };
    
    case 'CLEAR_RECENT':
      localStorage.setItem('melodyflow_recent', JSON.stringify([]));
      return {
        ...state,
        recentlyPlayed: []
      };
      
    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [state, dispatch] = useReducer(favoritesReducer, initialState);

  return (
    <FavoritesContext.Provider value={{ state, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}