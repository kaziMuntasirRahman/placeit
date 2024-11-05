import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import Root from './root/Root.jsx'
import Routes from './routes/Routes.jsx'
import DataProvider from './providers/DataProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataProvider>
      <RouterProvider router={Routes}>
        <Root />
      </RouterProvider>
    </DataProvider>
  </StrictMode>,
)
