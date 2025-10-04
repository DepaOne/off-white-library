import Header from './components/Header.jsx'
import SwatchGrid from './components/SwatchGrid.jsx'
import colors from './data/colors.js'

function App() {
  // Teaching: Keep App lean; treat it as a composition root. State/logic grows here or
  // lifts up here later when multiple feature areas need to communicate.
  return (
    <div className="app-container py-10">
      <Header />
      <SwatchGrid colors={colors} />
    </div>
  )
}

export default App
