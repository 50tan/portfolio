import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  return (
    <main>
      <h1>Goje Tanishq</h1>
      <p>I turn messy real-world data problems into working web apps.</p>
      <small>Portfolio coming soon.</small>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
