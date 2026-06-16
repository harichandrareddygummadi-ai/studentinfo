
const SearchBar = ({
  searchTerm,
  setSearchTerm,
  branchFilter,
  setBranchFilter,
  sortBy,
  setSortBy,
  branches
}) => {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by name, roll no., or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button className="clear-btn" onClick={() => setSearchTerm('')}>
            ✕
          </button>
        )}
      </div>

      <div className="filters-wrapper">
        <div className="filter-group">
          <label htmlFor="branch-select">Branch:</label>
          <select
            id="branch-select"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="filter-select"
          >
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select">Sort By:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="name">Name (A-Z)</option>
            <option value="gpa">GPA (High-Low)</option>
            <option value="rollNumber">Roll Number</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
