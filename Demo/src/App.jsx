 import Counter from "./Counter"
import Greet from "./Greet"
import Toggle from "./Toggle"
import Home from "./Home"
import Props from "./Props"









import {BrowserRouter, Route, Routes, Link} from 'react-router-dom'
function App() {
   
return (
    <>
    <BrowserRouter>

      <nav>

          <Link to= "/">Home Page</Link>

          <Link to= "/counter">Counter</Link>

          <Link to= "/greet">Greet</Link>

          <Link to = "/toggle"> Toggle</Link>

          <Link to = "/props"> Props</Link>

      </nav>


      <Routes>

          <Route path="/" element={<Home/>} />

          <Route path="/counter" element={<Counter/>} />

          <Route path="/greet" element={<Greet/>} />

          <Route path="/toggle" element={<Toggle/>} />

          <Route path="/props" element={<Props name="John Doe" age={22}/>} />






        
      </Routes>
       
  
    </BrowserRouter>
    </>
  )
}
export default App