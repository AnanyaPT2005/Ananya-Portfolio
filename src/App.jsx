
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';

function NotFound() {
  return (
    <main className="project-detail-page">
      <div className="container">
        <h1>404 — Page not found</h1>
        <p className="detail-body">
          The page you're looking for doesn't exist.
        </p>
        <a href="/" className="primary-button">
          Return Home
        </a>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/:projectId"
          element={<ProjectDetails />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
