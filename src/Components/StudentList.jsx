import StudentCard from './StudentCard';

const StudentList = ({ students, onViewProfile, onEditStudent }) => {
  return (
    <div className="student-list-container">
      {students.length > 0 ? (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onViewProfile={onViewProfile}
              onEditStudent={onEditStudent}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">📂</div>
          <h3>No students registered</h3>
          <p>Please click "Add Student" to create a new record.</p>
        </div>
      )}
    </div>
  );
};

export default StudentList;
