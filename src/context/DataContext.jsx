import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from 'react';

import { getIndicators } from '../services/bffClient';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFallback, setIsFallback] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [message, setMessage] = useState('');

  const pendingRequest = useRef(null);

  const refreshData = useCallback(() => {
    if (pendingRequest.current) {
      return pendingRequest.current;
    }

    setLoading(true);
    setError(null);

    const request = (async () => {
      try {
        const data = await getIndicators();

        setItems(data.items);
        setIsFallback(data.isFallback);
        setLastUpdated(data.lastUpdated);
        setMessage(data.message);

        return {
          success: true,
          isFallback: data.isFallback,
          message: data.message,
        };
      } catch {
        setError(
          'No fue posible conectar con el BFF. Verifica que el servidor esté ejecutándose.',
        );

        return {
          success: false,
          message: 'Error de conexión con el BFF',
        };
      } finally {
        setLoading(false);
        pendingRequest.current = null;
      }
    })();

    pendingRequest.current = request;

    return request;
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  return (
    <DataContext.Provider
      value={{
        items,
        loading,
        error,
        isFallback,
        lastUpdated,
        message,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error(
      'useData debe utilizarse dentro de DataProvider',
    );
  }

  return context;
}
