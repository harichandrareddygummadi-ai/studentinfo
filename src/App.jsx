import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { StudentProvider } from './Context/StudentContext';
import ErrorBoundary from './Components/ErrorBoundary';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import AddStudent from './Pages/AddStudent';
import EditStudent from './Pages/EditStudent';
import StudentProfile from './Pages/StudentProfile';
import StatisticsPage from './Pages/StatisticsPage';
import About from './Pages/About';
import './App.css';

// Wrappers to adapt parameters as props to avoid editing StudentProfile/EditStudent
const EditStudentWrapper = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return <EditStudent studentId={id} onNavigateBack={() => navigate('/dashboard')} />;
};

const StudentProfileWrapper = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <StudentProfile
      studentId={id}
      onNavigateBack={() => navigate('/dashboard')}
      onEditStudent={(editId) => navigate(`/edit/${editId}`)}
    />
  );
};

function App() {
  const navigate = useNavigate();

  return (
    <ErrorBoundary>
      <StudentProvider>
        <div className="app-wrapper">
          <Navbar />
          <main className="main-content-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={
                <Dashboard
                  onViewProfile={(id) => navigate(`/student/${id}`)}
                  onEditStudent={(id) => navigate(`/edit/${id}`)}
                />
              } />
              <Route path="/add" element={<AddStudent />} />
              <Route path="/edit/:id" element={<EditStudentWrapper />} />
              <Route path="/student/:id" element={<StudentProfileWrapper />} />
              <Route path="/statistics" element={<StatisticsPage />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <footer className="system-footer">
            <p>© {new Date().getFullYear()} Student Management Portal. All rights reserved.</p>
            <p>ECE Department Admin Panel</p>
          </footer>
        </div>
      </StudentProvider>
    </ErrorBoundary>
  );
}

export default App;