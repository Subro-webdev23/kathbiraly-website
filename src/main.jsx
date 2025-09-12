import { StrictMode } from 'react'
import { Provider } from 'react-redux';
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './routers/router.jsx'
import { RouterProvider } from "react-router-dom";
import store from './redux/store';
import 'react-loading-skeleton/dist/skeleton.css'
import { SkeletonTheme } from 'react-loading-skeleton';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SkeletonTheme baseColor="#E9E9E9" highlightColor="#D4D4D4">
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </SkeletonTheme>
  </StrictMode>,
)
