import Pet from './components/Pet'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="header">
        <h1>Pixel Study</h1>
        <p>Estude, cuide e evolua!</p>
      </header>

      <section className="dashboard">
        <div className="panel pet-panel">
          <h2>Meu companheiro</h2>

          <div className="pet">
            <Pet stage="egg" />
          </div>

          <h3>Nível 1</h3>

          <progress value={0} max={100} />
          <p>0 / 100 XP</p>
        </div>

        <div className="panel timer-panel">
          <h2>Tempo de foco</h2>
          <div className="timer">25:00</div>
          <p>Sessão de estudos</p>
        </div>
      </section>
    </main>
  )
}

export default App