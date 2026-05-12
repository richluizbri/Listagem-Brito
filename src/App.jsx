import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "./Login"
import Cadastro from "./Cadastro"
import Listagem from "./Listagem"

import "./App.css"

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/cadastro" element={<Cadastro />} />

        <Route path="/listagem" element={<Listagem />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App