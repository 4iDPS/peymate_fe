import React, { Suspense } from 'react';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { Container } from '@/ui/components/Container';
import { Toaster } from '@/ui/components/Toaster';

const TanStackRouterDevtools =
  process.env.NODE_ENV === 'production'
    ? () => null // Render nothing in production
    : React.lazy(() =>
        // Lazy load in development
        import('@tanstack/router-devtools').then(res => ({
          default: res.TanStackRouterDevtools,
          // For Embedded Mode
          // default: res.TanStackRouterDevtoolsPanel
        })),
      );

interface AppRouteContext {
  isAuthenticated?: boolean;
}

export const Route = createRootRouteWithContext<AppRouteContext>()({
  component: () => (
    <>
      <Toaster />
      <Container>
        <Outlet />
      </Container>
      <Suspense>
        <TanStackRouterDevtools />
      </Suspense>
    </>
  ),
});
