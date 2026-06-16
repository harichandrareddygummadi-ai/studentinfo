import { useState } from 'react';
import { useStudents } from '../Context/StudentContext';
import Statistics from '../Components/Statistics';
import SearchBar from '../Components/SearchBar';
import StudentCard from '../Components/StudentCard';

const Dashboard = ({ onViewProfile, onEditStudent }) => {
  const { students } = useStudents();
  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  // Filter students
  const filteredStudents = students
    .filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBranch = branchFilter === 'All' || student.branch === branchFilter;
      
      return matchesSearch && matchesBranch;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'gpa') {
        return parseFloat(b.gpa) - parseFloat(a.gpa); // High to Low
      } else if (sortBy === 'rollNumber') {
        return a.rollNumber.localeCompare(b.rollNumber);
      }
      return 0;
    });

  // Get branches list for filters
  const branches = ['All', ...new Set(students.map((s) => s.branch))];

  return (
    <div className="dashboard-page fade-in">
      <div className="page-header-container">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of student demographics, metrics, and administration.</p>
        </div>
      </div>

      <Statistics />

      <div className="content-card control-bar">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          branchFilter={branchFilter}
          setBranchFilter={setBranchFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          branches={branches}
        />
      </div>

      <div className="students-section">
        <div className="section-header">
          <h3>Student Directory ({filteredStudents.length})</h3>
          <span className="results-count">
            Showing {filteredStudents.length} of {students.length} students
          </span>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="student-grid">
            {filteredStudents.map((student) => (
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
            <div className="empty-icon">🔍</div>
            <h3>No Students Found</h3>
            <p>Try modifying your search or branch filters to find who you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
