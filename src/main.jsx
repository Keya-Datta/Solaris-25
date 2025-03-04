import { StrictMode } from 'react' // Import StrictMode for development mode checks
import { createRoot } from 'react-dom/client' // Import createRoot for rendering React app
import './index.css' // Import global styles
import App from './App.jsx' // Import main App component

createRoot(document.getElementById('root')).render(
  <StrictMode> {/* Wrap app in StrictMode for development mode checks */}
    <App /> {/* Render main App component */}
  </StrictMode>,
)
