import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import welcomeImage from './images/welcome.jpeg'

function App() {
  console.log("React app started");

  let userName = "Misbahudeen";
  const externalImage = "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202508/mammooty-192113245-16x9_0.png?VersionId=fte94gIaQq46SYGEBqTSbCmkvZLXXZTF&size=690:388";

  // Inline CSS for the heading
  const headingStyle = {
    color: '#007bff',
    fontWeight: 'bold',
    marginBottom: '1rem'
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow text-center" style={{ maxWidth: '30rem', width: '100%' }}>
        <div className="card-body p-4">

          {/* Welcome Inline CSS */}
          <h2 className="card-title" style={headingStyle}>
            Welcome to React Learning, {userName}
          </h2>

          {/* Images Section */}
          <div className="my-3 d-flex flex-column align-items-center">
            {/* internal Image */}
            <img
              src={welcomeImage}
              alt="Internal Welcome"
              className="img-fluid rounded mb-3"
              style={{ width: '300px' }}
            />
            {/* external Image */}
            <img  
              src={externalImage}
              alt="React Logo"
              className="img-fluid rounded"
              style={{width:'300px'}}
            />
          </div>

          
          <p className="card-text text-muted lead mt-3">
            This is your first card with images and styles!
          </p>

        </div>
      </div>
    </div>
  )
}

export default App
