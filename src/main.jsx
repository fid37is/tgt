import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { routes } from './meta.js'
import './styles.css'
const root = document.getElementById('root')
const known = routes.includes(location.pathname.replace(/\/$/, '') || '/')
const app = <BrowserRouter><App /></BrowserRouter>
if (known && root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app)
