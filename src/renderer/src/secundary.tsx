import './assets/main.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Carousel } from './pages/carrossel'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Carousel />
  </StrictMode>
)
