import { useParams, Link } from "react-router-dom";

function Student() {
  const params = useParams();

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h1>Welcome, {params.name}!</h1>

        <Link to="/">Go Home</Link>
      </div>
    </div>
  );
}

export default Student;
