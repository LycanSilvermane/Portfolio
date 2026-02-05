import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div className="container my-4">
      <h2>Contacto</h2>
      <p>Teléfono: +XX XXX XXX XXX</p>
      <p>Email: contacto@serviciotecnico.com</p>

      <a className="btn btn-success" href="https://wa.me/XXXXXXXXXX">
        WhatsApp
      </a>
    </div>
  );
}
