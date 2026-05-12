import { useState } from "react"
import "./Listagem.css"

function Listagem() {

  const [jogos, setJogos] = useState([
    {
      titulo: "The Last of Us",
      plataforma: "PlayStation",
      ano: 2013
    },
    {
      titulo: "Hollow Knight",
      plataforma: "PC",
      ano: 2017
    },
    {
      titulo: "Zelda: TOTK",
      plataforma: "Nintendo Switch",
      ano: 2023
    }
  ])

  const [titulo, setTitulo] = useState("")
  const [plataforma, setPlataforma] = useState("")
  const [ano, setAno] = useState("")

  const [editando, setEditando] = useState(null)

  function adicionarJogo(e) {
    e.preventDefault()

    if (!titulo || !plataforma || !ano) {
      alert("Preencha todos os campos")
      return
    }

    if (editando !== null) {

      const listaAtualizada = jogos.map((jogo, index) => {
        if (index === editando) {
          return { titulo, plataforma, ano }
        }
        return jogo
      })

      setJogos(listaAtualizada)
      setEditando(null)

    } else {

      const novoJogo = { titulo, plataforma, ano }
      setJogos([...jogos, novoJogo])
    }

    setTitulo("")
    setPlataforma("")
    setAno("")
  }

  function excluirJogo(index) {
    const novaLista = jogos.filter((_, i) => i !== index)
    setJogos(novaLista)
  }

  function editarJogo(index) {
    setTitulo(jogos[index].titulo)
    setPlataforma(jogos[index].plataforma)
    setAno(jogos[index].ano)
    setEditando(index)
  }

  return (
    <div className="container">

      <div className="tabela">

        <div className="tabela-header">
          <div className="tabela-header-icon">🎮</div>
          <div>
            <h1>Minha Biblioteca</h1>
            <p>{jogos.length} {jogos.length === 1 ? "jogo cadastrado" : "jogos cadastrados"}</p>
          </div>
        </div>

        <form className="formulario" onSubmit={adicionarJogo}>

          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />

          <input
            type="text"
            placeholder="Plataforma"
            value={plataforma}
            onChange={(e) => setPlataforma(e.target.value)}
          />

          <input
            type="number"
            placeholder="Ano"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
          />

          <button type="submit">
            {editando !== null ? "✓ Salvar" : "+ Adicionar"}
          </button>

        </form>

        <div className="table-wrapper">
          <table>

            <thead>
              <tr>
                <td>Título</td>
                <td>Plataforma</td>
                <td>Ano</td>
                <td>Editar</td>
                <td>Excluir</td>
              </tr>
            </thead>

            <tbody>

              {jogos.length === 0 && (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">
                      <span>🕹️</span>
                      <p>Nenhum jogo cadastrado ainda.</p>
                    </div>
                  </td>
                </tr>
              )}

              {jogos.map((jogo, index) => (
                <tr key={index}>

                  <td>{jogo.titulo}</td>

                  <td>{jogo.plataforma}</td>

                  <td>
                    <span className="badge-ano">{jogo.ano}</span>
                  </td>

                  <td>
                    <button
                      className="editar"
                      onClick={() => editarJogo(index)}
                    >
                      📝
                    </button>
                  </td>

                  <td>
                    <button
                      className="excluir"
                      onClick={() => excluirJogo(index)}
                    >
                      🗑️
                    </button>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

      </div>

    </div>
  )
}

export default Listagem