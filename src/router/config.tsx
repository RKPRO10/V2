import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

// Import asynchrone : HomePage n'est chargée que si on est sur la route '/'
const HomePage = lazy(() => import('../pages/home/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
];

export default routes;