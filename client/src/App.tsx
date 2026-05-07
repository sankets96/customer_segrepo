import { Routes, Route, Link, useLocation } from 'react-router-dom';
import CustomersPage from './pages/CustomersPage';
import SegmentsPage from './pages/SegmentsPage';
import TagsPage from './pages/TagsPage';

function App() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="app">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          Customer Segmentation
        </Link>
        <div className="navbar-nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Customers
          </Link>
          <Link to="/segments" className={`nav-link ${isActive('/segments') ? 'active' : ''}`}>
            Segments
          </Link>
          <Link to="/tags" className={`nav-link ${isActive('/tags') ? 'active' : ''}`}>
            Tags
          </Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<CustomersPage />} />
          <Route path="/segments" element={<SegmentsPage />} />
          <Route path="/tags" element={<TagsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;