import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const togglePassword = () => {
    setShowPassword(!showPassword)
  }

  const login = async () => {
    setError('')

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          senha,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.mensagem || 'Erro ao realizar login')
      }

      // 🔐 Salvar dados no localStorage
      localStorage.setItem('token', data.token)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))

      // 🚀 Redirecionar para Home
      navigate('/home')
    } catch (err) {
      setError(err.message || 'Email ou senha inválidos')
    }
  }

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow p-4" style={{ maxWidth: 400, width: '100%' }}>
        <div className="text-center mb-3">
          <div className="fw-bold text-success fs-4">🌱 Vida Verde</div>
          <small className="text-muted">Acesso do usuário</small>
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="email@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Senha</label>

          <div className="input-group">
            <input
              type={showPassword ? 'text' : 'password'}
              className="form-control"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            <span
              className="input-group-text"
              style={{ cursor: 'pointer' }}
              onClick={togglePassword}
            >
              <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
            </span>
          </div>
        </div>

        <button className="btn btn-success w-100" onClick={login}>
          Entrar
        </button>

        {error && (
          <div className="text-danger text-center mt-2">
            {error}
          </div>
        )}
      </div>
    </div>
  )
}
