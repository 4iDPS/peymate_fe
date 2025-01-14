// Import the generated route tree
import useAuth from '@/hooks/useAuth';
import { routeTree } from './routeTree.gen';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Create a new router instance
const router = createRouter({
  routeTree,

  /**
   * TODO:
   * we have to integrate with zustand store.
   * passing the store as context to router here,
   * so that we can access the context through all the routes.
   *
   * @see https://tanstack.com/router/v1/docs/framework/react/examples/authenticated-routes
   */
  context: {
    isAuthenticated: undefined,
  },
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient();

// Here we should put all the context for the App
export default function App() {
  // TODO: might change to a context provider or zustand selector
  const auth = useAuth();

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} context={{ isAuthenticated: auth.isAuthenticated }} />;
    </QueryClientProvider>
  );
}
