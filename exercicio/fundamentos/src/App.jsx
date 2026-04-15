import './App.css'
import CartaoPerfil from './components/CartaoPerfil'
import Contador from './components/Contador'
import ListaCompras from './components/ListaCompras'

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Exercícios React</h1>
        <p>Cartão de perfil, contador e lista de compras</p>
      </header>

      <section className="perfil-section">
        <h2>Cartões de Perfil</h2>
        <div className="perfil-grid">
          <CartaoPerfil
            nome="Ana Silva"
            idade={28}
            profissao="Desenvolvedora Front-end"
            foto="https://i.pravatar.cc/150?img=5"
          />
          <CartaoPerfil
            nome="Lucas Pereira"
            idade={32}
            profissao="Designer UX/UI"
            foto="https://i.pravatar.cc/150?img=12"
          />
          <CartaoPerfil
            nome="Mariana Costa"
            idade={24}
            profissao="Analista de Dados"
            foto="https://i.pravatar.cc/150?img=15"
          />
        </div>
      </section>

      <Contador />
      <ListaCompras />
    </main>
  )
}

export default App
