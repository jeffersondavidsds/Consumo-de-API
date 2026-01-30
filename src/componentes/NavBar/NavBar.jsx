import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Produtos from "../Produtos/Produtos.jsx"
import styles from "../NavBar/NavBar.module.scss";
import Home from "../Home/Home.jsx"

function NavBar() {
  return (
    <BrowserRouter>
    <nav className={styles.navBarHeader}>
      <h1>Aniwear Store</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/produtos">Produtos</Link></li>
      </ul>
    </nav>

<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/produtos" element={<Produtos />} />
</Routes>
    </BrowserRouter>
  )
}

export default NavBar;