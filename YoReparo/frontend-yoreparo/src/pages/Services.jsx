import Navbar from "../components/Navbar";
import { services } from "../data/services";

export default function Services() {
  return (
    <div className="container my-4">
      <h2 className="mb-4">Nuestros Servicios</h2>
      <div className="row">
        {services.map((s) => (
          <div key={s.id} className="clo-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5>{s.title}</h5>
                <p>{s.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
