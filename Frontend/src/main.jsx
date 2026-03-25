import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Import component chính của bạn
import './index.css' // Nếu bạn có file CSS, không có thì xóa dòng này

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)