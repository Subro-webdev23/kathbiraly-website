import { StrictMode } from 'react'
import { Provider } from 'react-redux';
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './routers/router.jsx'
import { RouterProvider } from "react-router-dom";
import store from './redux/store';
import ScrollToTop from './components/shared/ScrollToTop.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      
      <RouterProvider router={router}><ScrollToTop/></RouterProvider>
    </Provider>
  </StrictMode>,
)
