import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { createContext, useContext, useState, ReactNode } from 'react';
import HomePage from './pages/HomePage';
import TryAgainPage from './pages/TryAgainPage';
import YouTubePage from './pages/YouTubePage';
import Layout from './components/Layout';

// Create context for mystery button visibility
interface MysteryContextType {
  showMystery: boolean;
  setShowMystery: (show: boolean) => void;
}

const MysteryContext = createContext<MysteryContextType | undefined>(undefined);

export function useMystery() {
  const context = useContext(MysteryContext);
  if (!context) {
    throw new Error('useMystery must be used within MysteryProvider');
  }
  return context;
}

function MysteryProvider({ children }: { children: ReactNode }) {
  const [showMystery, setShowMystery] = useState(false);

  return (
    <MysteryContext.Provider value={{ showMystery, setShowMystery }}>
      {children}
    </MysteryContext.Provider>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const tryAgainRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/try-again',
  component: TryAgainPage,
});

const youtubeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/mystery',
  component: YouTubePage,
});

const routeTree = rootRoute.addChildren([indexRoute, tryAgainRoute, youtubeRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <MysteryProvider>
      <RouterProvider router={router} />
    </MysteryProvider>
  );
}
