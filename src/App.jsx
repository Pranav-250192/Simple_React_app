import React from 'react'
import './index.css'

function App() {
  return (
    <div className="container">
      <h1>Coolify Testing App</h1>
      <p>This is a simple React application designed for testing deployments on Coolify.</p>
      <div className="card">
        <button onClick={() => alert("Interactivity is working!")}>
          Test Interaction
        </button>
      </div>
    </div>
  )
}

export default App
