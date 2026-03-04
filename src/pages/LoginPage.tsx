import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useEcomRouter } from '../router'

export function LoginPage() {
  const { completeLogin, session } = useEcomRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const loginSalt = useMemo(
    () => Math.random().toString(36).slice(2, 9),
    [],
  )

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const allowedEmail = 'qa.user@chaos.com'
    const allowedPassword = 'Chaos!123'

    if (!email || !password) {
      setError('Email and password are required.')
      return
    }

    if (email === allowedEmail && password === allowedPassword) {
      setError(null)
      completeLogin()
    } else {
      setError('Invalid credentials. Use the dedicated QA account.')
    }
  }

  const randomPlaceholder =
    ['test+qa', 'user+automation', 'bot+script'][Math.floor(Math.random() * 3)] +
    '@example.' +
    (session.tenantId === 'tenant-b' ? 'io' : 'com')

  return (
    <section
      className="page login-page"
      data-page-kind="login"
      data-unstable-login-fragment={loginSalt}
    >
      <h1>Chaos Login</h1>
      <p className="page-hint">
        Locators here should avoid dynamic attributes like{' '}
        <code>data-unstable-login-fragment</code>.
      </p>
      {error && (
        <p className="page-hint" style={{ color: '#f97373' }}>
          {error}
        </p>
      )}

      <form
        onSubmit={onSubmit}
        className="login-form"
        data-form-salt={loginSalt.slice(0, 4)}
      >
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="off"
            name={`email-${loginSalt}`}
            placeholder={randomPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name={`password-${Date.now() % 5}`}
            placeholder="Not really validated"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit" className="primary">
          Fake Login
        </button>
      </form>
    </section>
  )
}

