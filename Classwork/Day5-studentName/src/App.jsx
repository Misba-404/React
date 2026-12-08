import { Link, useNavigate } from "react-router-dom";

function App() {
  const students = ["Alexa", "Riya", "John", "Arun"];

  const navigate = useNavigate();

  function goToRiya() {
    navigate("/student/Riya");
  }

  return (
    <div className="container mt-5">
      <h2>Student List</h2>

      <ul className="list-group mb-4">
        {students.map((name) => (
          <li key={name} className="list-group-item">
            <Link to={`/student/${name}`}>{name}</Link>
          </li>
        ))}
      </ul>

      <button className="btn btn-primary" onClick={goToRiya}>
        Go to Riya
      </button>
    </div>
  );
}

export default App;