import { useAuth } from 'react-oidc-context'
import { useState } from 'react'
import axios from 'axios'
import './App.css'

import {
  cognitoAuthConfig
} from './authConfig'

function App() {
  const auth = useAuth()

  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const API_URL = 'https://f1hdu4zqm9.execute-api.us-east-1.amazonaws.com/upload-url'

  const handleLogout = () => {

    auth.removeUser()

    window.location.href =
      `${cognitoAuthConfig.cognitoDomain}/logout?client_id=${cognitoAuthConfig.client_id}&logout_uri=${encodeURIComponent(cognitoAuthConfig.redirect_uri)}`
  }

  const handleUpload = async () => {

    if (!file) {
      setMessage('Selecione uma imagem')
      return
    }

    try {

      setLoading(true)
      setMessage('Gerando URL de upload...')

      const response = await axios.get(API_URL)

      const uploadUrl = response.data.uploadUrl

      setMessage('Enviando imagem...')

      await axios.put(uploadUrl, file, {
        headers: {
          'Content-Type': file.type
        }
      })

      setMessage('Upload realizado com sucesso! 🎉')

    } catch (error) {

      console.error(error)

      setMessage('Erro no upload')

    } finally {

      setLoading(false)

    }
  }

  if (auth.isLoading) {
    return <div>Loading...</div>
  }

  if (!auth.isAuthenticated) {

    return (

      <button onClick={() => auth.signinRedirect()}>
        Login
      </button>

    )
  }
  return (
  <div className="page">

    <div className="container">

      <div className="header">
        <button
          className="logout-button"
          onClick=""
        >
          Logout
        </button>
      </div>

      <h1>☁️ Serverless Image Upload</h1>

      <div className="upload-section">

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        {file && (
          <span className="filename">
            {file.name}
          </span>
        )}

        <button
          className="upload-button"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? 'Enviando...' : 'Upload'}
        </button>

        </div>

        {message && (
          <p className="message">
            {message}
          </p>
        )}

        {file && (
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            className="preview"
          />
        )}

      </div>

    </div>
  )
}

export default App