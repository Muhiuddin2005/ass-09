import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './routes/routes.jsx'
import { RouterProvider } from 'react-router'
import { ToastContainer } from 'react-toastify'
import Authprovider from './context/Authprovider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Authprovider>
      <RouterProvider router={router} />
    <ToastContainer />
    </Authprovider>
  </StrictMode>,
  
      
)
