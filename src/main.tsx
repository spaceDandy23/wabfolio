import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/italiana/400.css'
import './styles/global.css'
import App from './App'

const container = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>
if (container.hasChildNodes() && container.querySelector('main')) hydrateRoot(container, app)
else createRoot(container).render(app)
