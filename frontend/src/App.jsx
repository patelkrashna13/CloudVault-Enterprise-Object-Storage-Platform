import './App.css'

function App() {
  return (
    <div className="app-shell">
      <div className="hero-card">
        <p className="eyebrow">CloudVault Phase 1</p>
        <h1>Secure login and storage foundation</h1>
        <p>
          This React UI is ready for a Spring Boot backend and PostgreSQL-backed authentication.
        </p>
        <div className="actions">
          <button type="button">Sign In</button>
          <button type="button" className="secondary">Create Account</button>
        </div>
      </div>
    </div>
  )
}

export default App
