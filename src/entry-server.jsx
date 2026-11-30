import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
export { routes, getMeta, fullTitle } from './meta.js'
export const render = url => renderToString(<StaticRouter location={url}><App /></StaticRouter>)
