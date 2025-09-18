import React from "react";
import ReactDOM from 'react-dom/client';
// import App from './App-jsx';
import App from "./App.jsx";
import './index.css';
import ContextProvider from "./context/Context.jsx";

ReactDOM.createRoot(document.getElementById('root')).render(
  <ContextProvider>
    <App />
  </ContextProvider>
)
// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
