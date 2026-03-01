import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/home';
function App() {
  
  return (
    <>
      <BrowserRouter> 
      <Routes>
        <Route index element={<Home />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
