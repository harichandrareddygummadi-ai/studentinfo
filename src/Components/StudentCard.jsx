import { useStudents } from '../Context/StudentContext';

const StudentCard = ({ student, onViewProfile, onEditStudent }) => {
  const { deleteStudent } = useStudents();

  // Helper for unique initials background
  const getInitialsBg = (name) => {
    const charCodeSum = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const hue = charCodeSum % 360;
    return `hsl(${hue}, 65%, 45%)`;
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      deleteStudent(student.id);
    }
  };

  return (
    <div className="student-card content-card fade-in" onClick={() => onViewProfile(student.id)}>
      <div className="card-header">
        <div
          className="student-avatar"
          style={{ backgroundColor: getInitialsBg(student.name) }}
        >
          {getInitials(student.name)}
        </div>
        <div className="student-badge-gpa">
          <span className="gpa-label">GPA</span>
          <span className="gpa-value">{student.gpa}</span>
        </div>
      </div>

      <div className="card-body">
        <h3 className="student-name">{student.name}</h3>
        <p className="student-roll">{student.rollNumber}</p>
        <p className="student-email">📧 {student.email}</p>
        
        <div className="card-meta">
          <span className={`branch-badge branch-${student.branch.toLowerCase().replace(/[^a-z0-9]/g, '')}`}>
            {student.branch}
          </span>
          <span className="section-badge">Sec {student.section}</span>
        </div>
      </div>

      <div className="card-actions" onClick={(e) => e.stopPropagation()}>
        <button
          className="action-btn view-btn"
          onClick={() => onViewProfile(student.id)}
          title="View Profile"
        >
          👤 Profile
        </button>
        <button
          className="action-btn edit-btn"
          onClick={() => onEditStudent(student.id)}
          title="Edit Details"
        >
          ✏️ Edit
        </button>
        <button
          className="action-btn delete-btn"
          onClick={handleDelete}
          title="Delete Student"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
