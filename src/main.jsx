import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//https://api.openweathermap.org/data/2.5/weather?lat=37.56&lon=127.978&appid=14b8e95a3d37d6a57d143ad3c4741e9f

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
