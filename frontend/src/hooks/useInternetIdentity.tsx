import { createContext, useContext, ReactNode } from 'react';

// Minimal stub for Internet Identity provider
// This allows the app to run without Internet Computer dependencies
interface InternetIdentityContextType {
  // Add any properties you need here if you plan to use Internet Identity later
}

const InternetIdentityContext = createContext<InternetIdentityContextType | undefined>(undefined);

export function useInternetIdentity() {
  const context = useContext(InternetIdentityContext);
  if (!context) {
    throw new Error('useInternetIdentity must be used within InternetIdentityProvider');
  }
  return context;
}

export function InternetIdentityProvider({ children }: { children: ReactNode }) {
  return (
    <InternetIdentityContext.Provider value={{}}>
      {children}
    </InternetIdentityContext.Provider>
  );
}
