import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AirbnbListing, AnalysisResults, User, ScanHistory } from '../types';

// Define the state interface
interface AppState {
  user: User | null;
  currentScan: AnalysisResults | null;
  scanHistory: ScanHistory[];
  isLoading: boolean;
  error: string | null;
  currentListing: AirbnbListing | null;
}

// Define action types
type AppAction =
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_CURRENT_SCAN'; payload: AnalysisResults }
  | { type: 'SET_SCAN_HISTORY'; payload: ScanHistory[] }
  | { type: 'ADD_SCAN_HISTORY'; payload: ScanHistory }
  | { type: 'SET_CURRENT_LISTING'; payload: AirbnbListing }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_ERROR' }
  | { type: 'CLEAR_CURRENT_SCAN' };

// Initial state
const initialState: AppState = {
  user: null,
  currentScan: null,
  scanHistory: [],
  isLoading: false,
  error: null,
  currentListing: null,
};

// Reducer function
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CURRENT_SCAN':
      return { ...state, currentScan: action.payload };
    case 'SET_SCAN_HISTORY':
      return { ...state, scanHistory: action.payload };
    case 'ADD_SCAN_HISTORY':
      return { ...state, scanHistory: [action.payload, ...state.scanHistory] };
    case 'SET_CURRENT_LISTING':
      return { ...state, currentListing: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    case 'CLEAR_CURRENT_SCAN':
      return { ...state, currentScan: null, currentListing: null };
    default:
      return state;
  }
};

// Create context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

// Helper functions
export const useUser = () => {
  const { state, dispatch } = useAppContext();
  return {
    user: state.user,
    setUser: (user: User) => dispatch({ type: 'SET_USER', payload: user }),
  };
};

export const useScan = () => {
  const { state, dispatch } = useAppContext();
  return {
    currentScan: state.currentScan,
    currentListing: state.currentListing,
    setCurrentScan: (scan: AnalysisResults) => dispatch({ type: 'SET_CURRENT_SCAN', payload: scan }),
    setCurrentListing: (listing: AirbnbListing) => dispatch({ type: 'SET_CURRENT_LISTING', payload: listing }),
    clearCurrentScan: () => dispatch({ type: 'CLEAR_CURRENT_SCAN' }),
  };
};

export const useScanHistory = () => {
  const { state, dispatch } = useAppContext();
  return {
    scanHistory: state.scanHistory,
    setScanHistory: (history: ScanHistory[]) => dispatch({ type: 'SET_SCAN_HISTORY', payload: history }),
    addScanHistory: (scan: ScanHistory) => dispatch({ type: 'ADD_SCAN_HISTORY', payload: scan }),
  };
};

export const useLoading = () => {
  const { state, dispatch } = useAppContext();
  return {
    isLoading: state.isLoading,
    setLoading: (loading: boolean) => dispatch({ type: 'SET_LOADING', payload: loading }),
  };
};

export const useError = () => {
  const { state, dispatch } = useAppContext();
  return {
    error: state.error,
    setError: (error: string | null) => dispatch({ type: 'SET_ERROR', payload: error }),
    clearError: () => dispatch({ type: 'CLEAR_ERROR' }),
  };
}; 