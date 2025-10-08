import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyNavbar from "./components/MyNavbar";
import "./css/custom.css"

function App() {
  return (
    <BrowserRouter>
      <div>
        <header>
        <MyNavbar/>
        </header>
        <main>
        </main>
        <footer></footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
