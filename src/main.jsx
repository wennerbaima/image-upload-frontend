import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

import { AuthProvider }
  from 'react-oidc-context'

import { cognitoAuthConfig }
  from './authConfig'

ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>

    <AuthProvider {...cognitoAuthConfig}>
      <App />
    </AuthProvider>

  </React.StrictMode>

)