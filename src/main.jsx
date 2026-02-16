import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './pages/Home'
import About from './pages/About'
import Course from './pages/Course'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

let AllRouter=createBrowserRouter(
  [
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"about-us",
      element:<About />
    },
    {
      path:"course",
      element:<Course/>
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={AllRouter} />
  </StrictMode>,
)
