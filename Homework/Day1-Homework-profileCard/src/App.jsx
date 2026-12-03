  import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import profilePhoto from './images/mathew.jpeg'

function App() {
  // Variables for person's name and description
  const personName = "Mathew";
  const personDescription = "Frontend Web Developer passionate about building clean, responsive user interfaces with React and Bootstrap.";
  
  // Direct external image link
  const externalBadgeImage = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjGRxnqmXvTz4gAG8mZTL9dYD083QJe5fDmu7_6CG5og&s=10";

  return (
    <>
      {/* Internal CSS styling the card */}
      <style>{`
        .custom-profile-card {
          border: 2px solid #007bff;
          padding: 25px;
          background-color: #f0f7ff;
          border-radius: 12px;
          max-width: 24rem;
          width: 100%;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
      `}</style>

      {/* Bootstrap centered layout */}
      <div className="container min-vh-100 d-flex justify-content-center align-items-center">
        <div className="card custom-profile-card text-center">
          <div className="card-body">

            {/* Internal Image (saved in src/images/) */}
            <img
              src={profilePhoto}
              alt="Profile"
              className="img-fluid rounded-circle mb-3"
              style={{ width: '140px', height: '140px', objectFit: 'cover' }}
            />

            {/* Person's Name */}
            <h3 className="card-title font-weight-bold text-dark">
              {personName}
            </h3>

            {/* Short Description */}
            <p className="card-text text-secondary mt-2">
              {personDescription}
            </p>

            {/* External Image */}
            <div className="mt-3">
              <img
                src={externalBadgeImage}
                alt="React Skill Badge"
                className="img-fluid"
                style={{ width: '150px' }}
              />
              <p className="text-muted">External image</p>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default App
