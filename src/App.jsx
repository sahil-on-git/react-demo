
import About from "./components/About";
import FullRecipe from "./components/FullRecipe";
import Home from "./components/Home";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Protect from "./components/Protect";

function App(){
  return <>
    <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path="/"  element={<Home/>}/>
            <Route path="/about" element={ <Protect> <About/> </Protect>}/>
            <Route path="/fullrecipe/:id" element={<FullRecipe/>}/>
            <Route path="/login" element={<Login/>}/>
        </Routes>
    </BrowserRouter>
      
  </>
}

export default App;