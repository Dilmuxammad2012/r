import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppProvider } from './context/AppContext.jsx'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Profile from './peges/Profile.jsx'
import Settings from './peges/Settings.jsx'
import ProductCards from './components/ProductCards.jsx'
import CartDeteil from './peges/CartDeteil.jsx'
import NotFound from './peges/NotFound.jsx'
import ErrorBoundary from './peges/ErrorBoundary.jsx'
import ProductDeteil from './peges/ProductDeteil.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "profile",
    element: <Profile />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "settings",
    element: <Settings />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "product/:id",
    element: <ProductDeteil />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "cart",
    element: <CartDeteil />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
)