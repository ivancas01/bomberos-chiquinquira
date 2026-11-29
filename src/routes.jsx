import { createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import Entity from './pages/Entity.jsx';
import Attention from './pages/Attention.jsx';
import Certificates from './pages/Certificates.jsx';
import Transparency from './pages/Transparency.jsx';
import Press from './pages/Press.jsx';
import Stations from './pages/Stations.jsx';
import NotFound from './pages/NotFound.jsx';

/**
 * routes.jsx — Definición centralizada de rutas.
 * Para V2: agregar rutas dinámicas (detalle de noticia, panel admin, etc.)
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true,                     element: <Home /> },
      { path: 'entidad',                 element: <Entity /> },
      { path: 'atencion-al-ciudadano',   element: <Attention /> },
      { path: 'certificados',            element: <Certificates /> },
      { path: 'transparencia',           element: <Transparency /> },
      { path: 'prensa',                  element: <Press /> },
      { path: 'estaciones',              element: <Stations /> },
      { path: '*',                       element: <NotFound /> },
    ],
  },
]);
