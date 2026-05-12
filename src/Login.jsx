import { Link, useNavigate } from "react-router-dom"
import "./Login.css"

function Login() {

  const navigate = useNavigate()

  function entrar(e) {
    e.preventDefault()
    navigate("/listagem")
  }

  return (
    <div className="container">

      <form className="card" onSubmit={entrar}>

        <div className="card-logo">
          <span>🎮</span>
        </div>

        <h1>Bem-vindo</h1>
        <p className="subtitle">Entre na sua conta para continuar</p>

        <div className="divider" />

        <div className="input-group">
          <label>E-mail</label>
          <input
            type="email"
            placeholder="seu@email.com"
          />
        </div>

        <div className="input-group">
          <label>Senha</label>
          <input
            type="password"
            placeholder="••••••••"
          />
        </div>

        <button type="submit">
          Entrar
        </button>

        <p>
          Não possui conta?
          <Link to="/cadastro"> Cadastre-se</Link>
        </p>

      </form>

    </div>
  )
}

export default Login