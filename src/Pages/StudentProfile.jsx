import { useStudents } from '../Context/StudentContext';

const StudentProfile = ({ studentId, onNavigateBack, onEditStudent }) => {
  const { getStudentById, deleteStudent } = useStudents();
  const student = getStudentById(studentId);

  const getInitialsBg = (name) => {
    const charCodeSum = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const hue = charCodeSum % 360;
    return `linear-gradient(135deg, hsl(${hue}, 75%, 40%) 0%, hsl(${(hue + 40) % 360}, 75%, 35%) 100%)`;
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      deleteStudent(student.id);
      onNavigateBack();
    }
  };

  if (!student) {
    return (
      <div className="error-fallback">
        <h2>Student Not Found</h2>
        <p>The student record you are trying to view does not exist.</p>
        <button className="primary-btn" onClick={onNavigateBack}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="profile-page fade-in">
      <div className="page-header-container">
        <div>
          <button className="back-link-btn" onClick={onNavigateBack}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-sidebar content-card text-center">
          <div
            className="profile-avatar-large"
            style={{ background: getInitialsBg(student.name) }}
          >
            {getInitials(student.name)}
          </div>
          <h2 className="profile-name-title">{student.name}</h2>
          <p className="profile-roll-subtitle">{student.rollNumber}</p>
          <span className={`branch-badge branch-${student.branch.toLowerCase().replace(/[^a-z0-9]/g, '')} large-badge`}>
            {student.branch}
          </span>

          <div className="profile-sidebar-stats">
            <div className="sidebar-stat-item">
              <span className="sidebar-stat-val">{student.gpa}</span>
              <span className="sidebar-stat-lbl">GPA</span>
            </div>
            <div className="sidebar-stat-item">
              <span className="sidebar-stat-val">{student.section}</span>
              <span className="sidebar-stat-lbl">Section</span>
            </div>
            <div className="sidebar-stat-item">
              <span className="sidebar-stat-val">{student.admissionYear}</span>
              <span className="sidebar-stat-lbl">Year</span>
            </div>
          </div>

          <div className="profile-sidebar-actions">
            <button className="primary-btn full-width" onClick={() => onEditStudent(student.id)}>
              ✏️ Edit Profile
            </button>
            <button className="danger-btn full-width" onClick={handleDelete}>
              🗑️ Delete Profile
            </button>
          </div>
        </div>

        <div className="profile-details-content content-card">
          <h3 className="section-title">Registration Details</h3>
          
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Email Address</span>
              <span className="detail-value">{student.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone Number</span>
              <span className="detail-value">{student.phone}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Gender</span>
              <span className="detail-value">{student.gender}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Admission Year</span>
              <span className="detail-value">{student.admissionYear}</span>
            </div>
            <div className="detail-item full-width-item">
              <span className="detail-label">Branch & Department</span>
              <span className="detail-value">
                {student.branch === 'ECE' ? 'Electronics & Communication Engineering' : `${student.branch} Department`}
              </span>
            </div>
            <div className="detail-item full-width-item">
              <span className="detail-label">Home Address</span>
              <span className="detail-value">{student.address}</span>
            </div>
          </div>

          <div className="academic-standing-box">
            <h4>Academic Standing Status</h4>
            <div className="gpa-progress-bar-container">
              <div className="gpa-progress-bar" style={{ width: `${(parseFloat(student.gpa) / 10.0) * 100}%` }}></div>
            </div>
            <div className="gpa-progress-labels">
              <span>0.0</span>
              <span className="current-standing-text">
                Current GPA: <strong>{student.gpa}</strong> (
                {parseFloat(student.gpa) >= 9.0
                  ? 'First Class with Distinction'
                  : parseFloat(student.gpa) >= 8.0
                  ? 'First Class'
                  : parseFloat(student.gpa) >= 6.5
                  ? 'Second Class'
                  : 'Satisfactory'}
                )
              </span>
              <span>10.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
