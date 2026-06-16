import { useStudents } from '../Context/StudentContext';
import StudentForm from '../Components/StudentForm';

const EditStudent = ({ studentId, onNavigateBack }) => {
  const { getStudentById, updateStudent } = useStudents();
  const student = getStudentById(studentId);

  const handleSave = (updatedData) => {
    updateStudent(studentId, updatedData);
    onNavigateBack();
  };

  if (!student) {
    return (
      <div className="error-fallback">
        <h2>Student Not Found</h2>
        <p>The student record you are trying to edit does not exist.</p>
        <button className="primary-btn" onClick={onNavigateBack}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="form-page fade-in">
      <div className="page-header-container">
        <div>
          <button className="back-link-btn" onClick={onNavigateBack}>
            ← Back to Dashboard
          </button>
          <h1 className="page-title text-glow">Edit Profile</h1>
          <p className="page-subtitle">Update registration details for {student.name}.</p>
        </div>
      </div>

      <div className="content-card form-container-card">
        <StudentForm key={student.id} initialData={student} onSave={handleSave} onCancel={onNavigateBack} />
      </div>
    </div>
  );
};

export default EditStudent;
