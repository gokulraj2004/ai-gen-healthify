import React, { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppRouter } from './router';
import { useAuth } from './hooks/useAuth';
import { setAccessTokenGetter } from './api/client';

const TokenSync: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { getAccessToken } = useAuth();

  useEffect(() => {
    setAccessTokenGetter(getAccessToken);
  }, [getAccessToken]);

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <TokenSync>
        <AppRouter />
      </TokenSync>
    </AuthProvider>
  );
};

export default App;