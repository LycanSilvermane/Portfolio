import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

/*import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Servicio Técnico</Link>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/servicios">Servicios</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/fallas">Fallas</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/galeria">Galería</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contacto">Contacto</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
*/
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body mb-4 animate__animated animate__slideInLeft">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex gap-3">
          <Link to="/" className="nav-link link-primary link-offset-2">
            Inicio
          </Link>
        </div>

        <div className="d-flex gap-3">
          <Link to="/servicios" className="nav-link link-primary link-offset-2">
            Servicios
          </Link>
        </div>

        <div className="d-flex gap-3">
          <Link to="/fallas" className="nav-link link-primary link-offset-2">
            Fallas
          </Link>
        </div>

        <div className="d-flex gap-3">
          <Link to="/galeria" className="nav-link link-primary link-offset-2">
            Galeria
          </Link>
        </div>

        <div className="d-flex gap-3">
          <Link to="/contacto" className="nav-link link-primary link-offset-2">
            Contactame
          </Link>
        </div>

        <div className="d-flex align-items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
