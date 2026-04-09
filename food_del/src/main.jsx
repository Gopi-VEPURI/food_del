
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FoodItemProvider } from './Components/ContextAPI.jsx'

createRoot(document.getElementById('root')).render(
  <FoodItemProvider>
    <App />
  </FoodItemProvider>
  
)
