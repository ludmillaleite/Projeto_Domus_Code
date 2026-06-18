import { BrowserRouter, Route, Routes } from "react-router-dom"
import Produtos from './pages/Produtos/Produtos'
import Home from "./pages/Home/Home";
import Cadastro from "./pages/Cadastro/Cadastro";
import Dashboard from "./pages/Dashboard/Dashboard";
import Login from "./pages/Login/Login";
import RotaProtegida from "./components/RotaProtegida/RotaProtegida";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/produtos/cadastro" element={
            <RotaProtegida>
              < Cadastro />
            </RotaProtegida>
          } />
          <Route path="/produtos/:categoria" element={<Produtos />} />
          <Route path="/produtos/" element={<Produtos />} />
          <Route path="/produtos/pesquisa" element={<Produtos />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;