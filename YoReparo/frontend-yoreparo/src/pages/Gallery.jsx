import Navbar from "../components/Navbar";

export default function Gallery() {
  return (
    <div className="container my-4">
      <h2 className="mb-4">Trabajos Realizados</h2>
      <div className="row">
        {[1, 2, 3].map((n) => (
          <div key={n} className="col-md-4 mb-3">
            <img
              src={`/img/trabajo${n}.jpg`}
              className="img-fluid rouded"
              alt="Trabajo realizado"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
