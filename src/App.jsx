import { useEffect, useRef, useState } from 'react'
import './App.css'
import Eye from './components/Eye'

const DEMO_EMAIL = 'matteo@gmail.com'
const DEMO_PASSWORD = '12345'
const SUCCESS_FLASH_DURATION = 1200

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [eyeStatus, setEyeStatus] = useState('normal')
  const [feedback, setFeedback] = useState('')
  const successTimerRef = useRef(null)

  useEffect(() => () => {
    window.clearTimeout(successTimerRef.current)
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    window.clearTimeout(successTimerRef.current)

    if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setEyeStatus('success')
      setFeedback('Acesso autorizado. Bem-vindo de volta.')
      successTimerRef.current = window.setTimeout(() => {
        setEyeStatus('normal')
      }, SUCCESS_FLASH_DURATION)
      return
    }

    setEyeStatus('hypervigilance')
    setFeedback('Acesso negado. Verifique seu email e senha.')
  }

  return (
    <main
      className={`app-shell${eyeStatus === 'hypervigilance' ? ' app-shell--hypervigilance' : ''}`}
    >
      <section className="eye-panel" aria-label="Monitor de segurança">
        <div className="eye-status">
          <span className={`status-indicator status-indicator--${eyeStatus}`} />
          <span>
            {eyeStatus === 'hypervigilance'
              ? 'HIPERVIGILÂNCIA'
              : eyeStatus === 'success'
                ? 'ACESSO AUTORIZADO'
                : 'SISTEMA ATIVO'}
          </span>
        </div>
        <Eye status={eyeStatus} />
        <p className="eye-caption">UNIDADE DE MONITORAMENTO // 01</p>
      </section>

      <section className="login-panel">
        <p className="eyebrow">NEXTRON // IDENTIFICAÇÃO</p>
        <h1>Acesse o sistema</h1>
        <p className="login-description">
          Informe suas credenciais para continuar.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="text"
            inputMode="email"
            autoComplete="username"
            placeholder="seu@email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">Confirmar acesso</button>
          <p
            className={`login-feedback${eyeStatus === 'hypervigilance' ? ' login-feedback--error' : ''}${eyeStatus === 'success' ? ' login-feedback--success' : ''}`}
            aria-live="polite"
          >
            {feedback || ' '}
          </p>
        </form>

      </section>
    </main>
  )
}

export default App
