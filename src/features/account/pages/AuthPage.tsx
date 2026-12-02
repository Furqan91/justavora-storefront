import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { useDocumentTitle } from '@/shared/lib/useDocumentTitle'

export function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isLogin = mode === 'login'
  useDocumentTitle(isLogin ? 'Sign in' : 'Create account')
  const [submitted, setSubmitted] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="container">
      <div className="auth">
        <div className="auth-art">
          <div>
            <p className="eyebrow">Justavora</p>
            <h2 className="h1" style={{ marginTop: '1rem' }}>{isLogin ? 'Welcome back.' : 'Make home easier.'}</h2>
            <p className="lead" style={{ marginTop: '1rem' }}>Track orders, save your favourites and check out faster.</p>
          </div>
          <img src="/products/ceramic-mug-set-4.svg" alt="" />
        </div>

        <form className="auth-form" onSubmit={submit}>
          <div>
            <h1 className="h2">{isLogin ? 'Sign in' : 'Create your account'}</h1>
            <p className="muted" style={{ marginTop: '0.5rem' }}>
              {isLogin ? 'New here? ' : 'Already have an account? '}
              <Link className="link" to={isLogin ? '/register' : '/login'}>{isLogin ? 'Create an account' : 'Sign in'}</Link>
            </p>
          </div>

          {!isLogin && (
            <div className="field-row">
              <div className="field"><label htmlFor="first">First name</label><input id="first" className="input" autoComplete="given-name" required /></div>
              <div className="field"><label htmlFor="last">Last name</label><input id="last" className="input" autoComplete="family-name" required /></div>
            </div>
          )}
          <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" className="input" autoComplete="email" required /></div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="input" autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={8} />
          </div>
          {isLogin ? (
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <label className="check"><input type="checkbox" /> Remember me</label>
              <a className="link small" href="#reset" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            </div>
          ) : (
            <label className="check"><input type="checkbox" required /> I agree to the <Link className="link" to="/policies/terms">terms</Link> and <Link className="link" to="/policies/privacy">privacy policy</Link></label>
          )}

          <button className="btn btn-primary btn-block" type="submit">{isLogin ? 'Sign in' : 'Create account'}</button>

          {submitted && (
            <div className="notice" role="status">
              <Icon name="info" size={18} />
              <span>Design preview: accounts aren't connected yet. You can still <Link className="link" to="/shop">shop</Link> and check out as a guest.</span>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
