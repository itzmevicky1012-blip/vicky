import React, { createContext, useContext, useReducer } from 'react';

const PlayerContext = createContext();

const initialState = {
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  playlist: [],
  currentIndex: 0
};

function playerReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_SONG':
      return {
        ...state,
        currentSong: action.payload.song,
        playlist: action.payload.playlist || state.playlist,
        currentIndex: action.payload.index || 0
      };
    case 'TOGGLE_PLAY':
      return {
        ...state,
        isPlaying: !state.isPlaying
      };
    case 'SET_PLAYING':
      return {
        ...state,
        isPlaying: action.payload
      };
    case 'SET_VOLUME':
      return {
        ...state,
        volume: action.payload
      };
    case 'SET_TIME':
      return {
        ...state,
        currentTime: action.payload
      };
    case 'SET_DURATION':
      return {
        ...state,
        duration: action.payload
      };
    case 'NEXT_SONG':
      const nextIndex = (state.currentIndex + 1) % state.playlist.length;
      return {
        ...state,
        currentSong: state.playlist[nextIndex],
        currentIndex: nextIndex
      };
    case 'PREV_SONG':
      const prevIndex = state.currentIndex === 0 ? state.playlist.length - 1 : state.currentIndex - 1;
      return {
        ...state,
        currentSong: state.playlist[prevIndex],
        currentIndex: prevIndex
      };
    default:
      return state;
  }
}

export function PlayerProvider({ children }) {
  const [state, dispatch] = useReducer(playerReducer, initialState);

  return (
    <PlayerContext.Provider value={{ state, dispatch }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return context;
}