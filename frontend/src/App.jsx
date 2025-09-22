
import { BrowserRouter, Route, Router } from 'react-router-dom'
import Pages from './Pages/pages'
function App() {
  

  return (
    <>
     <BrowserRouter>
     <Router>
      <Route>
        <Pages />
      </Route>
     </Router>
     </BrowserRouter>

    </>
  )
}

export default App
