import AttlogFilter from './AttlogFilter.jsx'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Biometrics attlog filter</h1>
        <p className="app-lead">
          Paste or open a <code>.dat</code> file, enter employee IDs, get the same line format with only
          those rows.
        </p>
      </header>
      <AttlogFilter />
    </main>
  )
}

export default App
