// import './index.css'
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'

// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// //import './index.css' // Ensure Engineer B's Tailwind styles are loaded
// import { TriageProvider } from './context/TriageContext' // Your new "Command Center"

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     {/* Wrapping the App makes AI data available everywhere */}
//     <TriageProvider>
//       <App />
//     </TriageProvider>
//   </React.StrictMode>,
// )

// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import './index.css' 
// import { TriageProvider } from './context/TriageContext'

// // Only one createRoot call is allowed
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     {/* Wrapping the App makes AI data available everywhere via Sara's logic */}
//     <TriageProvider>
//       <App />
//     </TriageProvider>
//   </React.StrictMode>,
// )

// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
// import App from './App.jsx'
// import './index.css'
// import { TriageProvider } from './context/TriageContext'
// import { BrowserRouter } from 'react-router-dom'

// <<<<<<< HEAD
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       {/* TriageProvider is inside BrowserRouter so navigation can trigger AI state changes if needed */}
// =======
// // Only ONE createRoot call
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     {/* 1. The Router handles the navigation (useNavigate) */}
//     <BrowserRouter> 
//       {/* 2. The TriageProvider handles the AI logic and data */}
// >>>>>>> origin/feat-ai-financial-logic
//       <TriageProvider>
//         <App />
//       </TriageProvider>
//     </BrowserRouter>
//   </React.StrictMode>,
// )

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { TriageProvider } from './context/TriageContext'

// We wrap TriageProvider inside BrowserRouter. 
// This allows Sara's AI logic to use navigation features (like redirecting to Financial Aid).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <TriageProvider>
        <App />
      </TriageProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
