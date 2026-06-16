import { useStudents } from '../Context/StudentContext';

const Statistics = () => {
  const { students } = useStudents();

  // Metrics calculations
  const totalStudents = students.length;
  
  const averageGpa = totalStudents > 0
    ? (students.reduce((sum, s) => sum + parseFloat(s.gpa), 0) / totalStudents).toFixed(2)
    : '0.00';

  const eceStudentsCount = students.filter((s) => s.branch === 'ECE').length;
  
  const topPerformers = students.filter((s) => parseFloat(s.gpa) >= 9.0).length;

  return (
    <div className="statistics-widgets-grid">
      <div className="stat-widget content-card fade-in">
        <div className="widget-header">
          <span className="widget-icon total-icon">👥</span>
          <span className="widget-title">Total Students</span>
        </div>
        <div className="widget-value">{totalStudents}</div>
        <div className="widget-footer positive-trend">Active records registered</div>
      </div>

      <div className="stat-widget content-card fade-in">
        <div className="widget-header">
          <span className="widget-icon gpa-icon">📈</span>
          <span className="widget-title">Average GPA</span>
        </div>
        <div className="widget-value">{averageGpa}</div>
        <div className="widget-footer">Out of 10.0 scale</div>
      </div>

      <div className="stat-widget content-card fade-in">
        <div className="widget-header">
          <span className="widget-icon branch-icon">⚡</span>
          <span className="widget-title">ECE Branch Students</span>
        </div>
        <div className="widget-value">{eceStudentsCount}</div>
        <div className="widget-footer">
          {totalStudents > 0 ? ((eceStudentsCount / totalStudents) * 100).toFixed(0) : 0}% of total strength
        </div>
      </div>

      <div className="stat-widget content-card fade-in">
        <div className="widget-header">
          <span className="widget-icon honors-icon">🏆</span>
          <span className="widget-title">Honors (GPA ≥ 9.0)</span>
        </div>
        <div className="widget-value">{topPerformers}</div>
        <div className="widget-footer">
          {totalStudents > 0 ? ((topPerformers / totalStudents) * 100).toFixed(0) : 0}% high achievers
        </div>
      </div>
    </div>
  );
};

export default Statistics;
