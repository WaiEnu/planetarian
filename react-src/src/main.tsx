/* eslint-disable @typescript-eslint/no-explicit-any */
// react-src/src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

const mount = () => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode><App /></React.StrictMode>
  )
}
// Cordova環境ではdeviceready後にマウント
if ((window as any).cordova) {
  document.addEventListener('deviceready', mount, false)
} else {
  mount() // ブラウザ開発時はそのままマウント
}