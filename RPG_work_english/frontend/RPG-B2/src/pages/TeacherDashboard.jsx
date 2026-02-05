import { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);

  useEffect(() => {
    setStudents([]);
    setExams([]);
  }, []);

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4 text-primary">Teacher Command Center</h1>

      <div className="row">
        <div className="col-mid-8">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white d-flex justify-content-between">
              <h5 className="mb-0">Class Roster</h5>
              <button className="btn btn-sm btn-outline-light">
                Export CSV
              </button>
            </div>
            <div className="card-body p-0">
              <table className="table table-hover table-striped mb-0">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>RPG Level</th>
                    <th>XP</th>
                    <th>Main Weakness</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((std) => (
                    <tr key={std.id}>
                      <td>
                        <img
                          src=""
                          width="30"
                          className="rounded-circle me-2"
                        />
                        {std.username}
                      </td>
                      <td>
                        <span className="badge bg-warning text-dark">
                          Lvl {std.level}
                        </span>
                      </td>
                      <td>{std.xp}</td>
                      <td className="text-danger">{std.weak_point}</td>
                      <td>
                        <button className="btn btn-sm btn-info">
                          View Logs
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-danger text-white">
              <h5 className="mb-0">Boss Management (Exams)</h5>
            </div>
            <div className="card-body">
              <button className="btn btn-danger w-100 mb-3">
                + Summon New Boss
              </button>
              <ul className="list-group">
                {exams.map((exam) => (
                  <li
                    key={exam.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {exam.name}
                    <span className="badge bg-secondary">
                      {exam.time / 60} min
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h6>Class Pass Rate</h6>
              <div className="progress" style={{ height: "25px" }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: "75%" }}
                >
                  75% B2 Reached
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
