import Header from "./common/Header"
import Home from "./Pages/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Anime from "./Pages/Anime"

function App() {


  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<Anime />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
