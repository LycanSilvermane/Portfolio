import { useState } from "react";
import { faultCodes } from "../data/faultCodes";
import Navbar from "../components/Navbar";

export default function FaultCodes() {
  const [brand, setBrand] = useState("");
  const [appliance, setAppliance] = useState("");
  const brands = [...new Set(faultCodes.map((f) => f.brand))];
  const appliances = [
    ...new Set(
      faultCodes
        .filter((f) => !brand || f.brand === brand)
        .map((f) => f.appliance),
    ),
  ];

  const filteredFaults = faultCodes.filter(
    (f) =>
      (!brand || f.brand === brand) &&
      (!appliance || f.appliance === appliance),
  );

  return (
    <div className="container my-4">
      <h2 className="mb-4">Códigos de Fallas</h2>
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            onChange={(e) => {
              setBrand(e.target.value);
              setAppliance("");
            }}
            value={brand}
          >
            <option value="">Todas las marcas</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            onChange={(e) => setAppliance(e.target.value)}
            value={appliance}
          >
            <option value="">Todos los electrodomésticos</option>
            {appliances.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        {filteredFaults.map((f) => (
          <div key={f.id} className="col-md-4 mb-3">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">
                  {f.code} - {f.appliance}
                </h5>
                <h6 className="card-subtitle mb-2 text-muted">{f.brand}</h6>
                <p className="card-text">{f.description}</p>
                <p className="card-text">
                  <strong>Solución:</strong>
                  {f.solution}
                </p>
              </div>
            </div>
          </div>
        ))}
        {filteredFaults.length === 0 && (
          <p className="text-center">
            No se encontraron fallas para estos filtros.
          </p>
        )}
      </div>
    </div>
  );
}
