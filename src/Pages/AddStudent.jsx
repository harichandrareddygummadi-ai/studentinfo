import { useNavigate } from 'react-router-dom';
import { useStudents } from '../Context/StudentContext';
import StudentForm from '../Components/StudentForm';

function AddStudent() {
  const { addStudent } = useStudents();
  const navigate = useNavigate();

  const handleSave = (studentData) => {
    addStudent(studentData);
    navigate('/dashboard');
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <div className="form-page fade-in">
      <div className="page-header-container">
        <div>
          <button className="back-link-btn" onClick={handleCancel}>
            ← Back to Dashboard
          </button>
          <h1 className="page-title text-glow">Register Student</h1>
          <p className="page-subtitle">Add a new student profile to the active database.</p>
        </div>
      </div>

      <div className="content-card form-container-card">
        <StudentForm onSave={handleSave} onCancel={handleCancel} />
      </div>
    </div>
  );
}

export default AddStudent;