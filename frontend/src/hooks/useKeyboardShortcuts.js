import { useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';

export function useKeyboardShortcuts() {
  const { state, dispatch } = usePlayer();

  useEffect(() => {
    const handleKeyPress = (event) => {
      // Only trigger if not typing in an input field
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }

      switch (event.code) {
        case 'Space':
          event.preventDefault();
          if (state.currentSong) {
            dispatch({ type: 'TOGGLE_PLAY' });
          }
          break;
        case 'ArrowRight':
          event.preventDefault();
          if (state.playlist.length > 0) {
            dispatch({ type: 'NEXT_SONG' });
          }
          break;
        case 'ArrowLeft':
          event.preventDefault();
          if (state.playlist.length > 0) {
            dispatch({ type: 'PREV_SONG' });
          }
          break;
        case 'ArrowUp':
          event.preventDefault();
          const newVolume = Math.min(1, state.volume + 0.1);
          dispatch({ type: 'SET_VOLUME', payload: newVolume });
          break;
        case 'ArrowDown':
          event.preventDefault();
          const lowerVolume = Math.max(0, state.volume - 0.1);
          dispatch({ type: 'SET_VOLUME', payload: lowerVolume });
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [state.currentSong, state.playlist.length, state.volume, dispatch]);
}