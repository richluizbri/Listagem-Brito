import { Link, useNavigate } from "react-router-dom"
import "./Cadastro.css"

function Cadastro() {

  const navigate = useNavigate()

  function cadastrar(e) {
    e.preventDefault()
    navigate("/listagem")
  }

  return (
    <div className="container">

      <form className="card" onSubmit={cadastrar}>

        <div className="card-logo">
          <span>🎮</span>
        </div>

        <h1>Criar conta</h1>
        <p className="subtitle">Preencha os dados para se cadastrar</p>

        <div className="divider" />

        <div className="input-group">
          <label>Nome completo</label>
          <input
            type="text"
            placeholder="João Silva"
          />
        </div>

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
          Cadastrar
        </button>

        <p>
          Já possui conta?
          <Link to="/"> Fazer login</Link>
        </p>

      </form>

    </div>
  )
}

export default Cadastro