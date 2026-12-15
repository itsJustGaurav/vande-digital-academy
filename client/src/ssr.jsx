import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

export function render(location) {
  const helmetContext = {}
  const app = React.createElement(
    HelmetProvider,
    { context: helmetContext },
    React.createElement(StaticRouter, { location }, React.createElement(App)),
  )

  return {
    markup: renderToString(app),
    helmet: helmetContext.helmet,
  }
}
