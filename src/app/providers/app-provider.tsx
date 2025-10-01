import { QueryClientRootProvider } from './query-client-provider.tsx';
import type { ReactNode } from 'react';

interface AppProviderProps {
  children: ReactNode;
}

const AppProvider = ({ children }: AppProviderProps) => {
  return <QueryClientRootProvider>{children}</QueryClientRootProvider>;
};

export { AppProvider };
