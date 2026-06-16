import { useStudents } from '../Context/StudentContext';

const StatisticsPage = () => {
  const { students } = useStudents();

  const total = students.length;

  if (total === 0) {
    return (
      <div className="statistics-page fade-in">
        <h1 className="page-title">Statistics</h1>
        <div className="empty-state content-card">
          <div className="empty-icon">📊</div>
          <h3>No Data Available</h3>
          <p>Register students first to view stats and visual analytics.</p>
        </div>
      </div>
    );
  }

  // Branch statistics
  const branchCounts = students.reduce((acc, s) => {
    acc[s.branch] = (acc[s.branch] || 0) + 1;
    return acc;
  }, {});

  const maxBranchCount = Math.max(...Object.values(branchCounts), 1);

  // GPA ranges: < 7.0, 7.0 - 8.0, 8.0 - 9.0, 9.0+
  const gpaRanges = {
    'Below 7.0': students.filter((s) => parseFloat(s.gpa) < 7.0).length,
    '7.0 - 8.0': students.filter((s) => parseFloat(s.gpa) >= 7.0 && parseFloat(s.gpa) < 8.0).length,
    '8.0 - 9.0': students.filter((s) => parseFloat(s.gpa) >= 8.0 && parseFloat(s.gpa) < 9.0).length,
    'Above 9.0': students.filter((s) => parseFloat(s.gpa) >= 9.0).length
  };

  const maxGpaRangeCount = Math.max(...Object.values(gpaRanges), 1);

  // Gender demographics
  const maleCount = students.filter((s) => s.gender === 'Male').length;
  const femaleCount = students.filter((s) => s.gender === 'Female').length;
  const otherGenderCount = students.filter((s) => s.gender === 'Other').length;

  // Sorting top performing students
  const topStudents = [...students]
    .sort((a, b) => parseFloat(b.gpa) - parseFloat(a.gpa))
    .slice(0, 5);

  return (
    <div className="statistics-page fade-in">
      <div className="page-header-container">
        <div>
          <h1 className="page-title">Analytics & Statistics</h1>
          <p className="page-subtitle">Visual breakdown of department metrics and academic performance.</p>
        </div>
      </div>

      <div className="charts-grid">
        {/* Branch Strength Card */}
        <div className="content-card chart-card">
          <h3 className="chart-title">Branch Strength Distribution</h3>
          <div className="bar-chart-container">
            {Object.entries(branchCounts).map(([branch, count]) => {
              const heightPct = (count / maxBranchCount) * 100;
              return (
                <div key={branch} className="bar-wrapper">
                  <div className="bar-value-label">{count}</div>
                  <div className="chart-bar-container">
                    <div
                      className={`chart-bar branch-bar-${branch.toLowerCase().replace(/[^a-z0-9]/g, '')}`}
                      style={{ height: `${heightPct}%` }}
                    ></div>
                  </div>
                  <div className="bar-label">{branch}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* GPA Distribution Card */}
        <div className="content-card chart-card">
          <h3 className="chart-title">Academic GPA Range Distribution</h3>
          <div className="bar-chart-container">
            {Object.entries(gpaRanges).map(([range, count]) => {
              const heightPct = (count / maxGpaRangeCount) * 100;
              return (
                <div key={range} className="bar-wrapper">
                  <div className="bar-value-label">{count}</div>
                  <div className="chart-bar-container">
                    <div
                      className="chart-bar gpa-range-bar"
                      style={{ height: `${heightPct}%` }}
                    ></div>
                  </div>
                  <div className="bar-label">{range}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gender Demographics Card */}
        <div className="content-card chart-card">
          <h3 className="chart-title">Student Demographics</h3>
          <div className="demographics-wrapper">
            <div className="demographic-row">
              <span className="demo-label">Male Students ({maleCount})</span>
              <div className="demo-bar-bg">
                <div className="demo-bar male-bar" style={{ width: `${(maleCount / total) * 100}%` }}></div>
              </div>
              <span className="demo-pct">{((maleCount / total) * 100).toFixed(0)}%</span>
            </div>

            <div className="demographic-row">
              <span className="demo-label">Female Students ({femaleCount})</span>
              <div className="demo-bar-bg">
                <div className="demo-bar female-bar" style={{ width: `${(femaleCount / total) * 100}%` }}></div>
              </div>
              <span className="demo-pct">{((femaleCount / total) * 100).toFixed(0)}%</span>
            </div>

            {otherGenderCount > 0 && (
              <div className="demographic-row">
                <span className="demo-label">Other ({otherGenderCount})</span>
                <div className="demo-bar-bg">
                  <div className="demo-bar other-bar" style={{ width: `${(otherGenderCount / total) * 100}%` }}></div>
                </div>
                <span className="demo-pct">{((otherGenderCount / total) * 100).toFixed(0)}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Top Performers Table Card */}
        <div className="content-card chart-card">
          <h3 className="chart-title">Academic Wall of Fame (Top 5)</h3>
          <div className="top-performers-table-container">
            <table className="top-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Name</th>
                  <th>Branch</th>
                  <th>GPA</th>
                </tr>
              </thead>
              <tbody>
                {topStudents.map((s, idx) => (
                  <tr key={s.id}>
                    <td>
                      <span className={`rank-badge rank-${idx + 1}`}>{idx + 1}</span>
                    </td>
                    <td className="top-student-name">{s.name}</td>
                    <td>{s.branch}</td>
                    <td>
                      <span className="top-gpa-badge">{s.gpa}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;
