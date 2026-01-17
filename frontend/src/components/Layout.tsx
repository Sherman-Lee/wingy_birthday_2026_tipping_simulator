import { Outlet } from '@tanstack/react-router';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
      <main className="flex-1 flex items-center justify-center p-4">
        <Outlet />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>© 2025. Built with love using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">caffeine.ai</a></p>
      </footer>
    </div>
  );
}
