import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import './FavoriteButton.css';

const FavoriteButton = ({ songId, className = '' }) => {
  const { state, dispatch } = useFavorites();
  const [isAnimating, setIsAnimating] = useState(false);
  const isFavorite = state.favorites.includes(songId);

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    dispatch({ type: 'TOGGLE_FAVORITE', payload: songId });
    
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button 
      className={`favorite-button ${isFavorite ? 'favorited' : ''} ${isAnimating ? 'animating' : ''} ${className}`}
      onClick={handleToggleFavorite}
    >
      <Heart className="heart-icon" />
    </button>
  );
};

export default FavoriteButton;