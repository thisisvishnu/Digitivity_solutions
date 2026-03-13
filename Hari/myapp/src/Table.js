import React, { useState } from 'react';
import './Table.css';

function Table({ columns, data }) {
  const [filter, setFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filtering
  const filteredData = data.filter(row =>
    columns.some(col =>
      String(row[col.accessor] || '')
        .toLowerCase()
        .includes(filter.toLowerCase())
    )
  );

  // Sorting
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal === bVal) return 0;
      if (sortConfig.direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
    return sorted;
  }, [filteredData, sortConfig]);

  const handleSort = key => {
    setSortConfig(prev => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  return (
    <div className="table-container">
      <input
        className="table-filter"
        placeholder="Filter..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <table className="custom-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.accessor}
                onClick={() => handleSort(col.accessor)}
                className={
                  sortConfig.key === col.accessor ? 'sorted' : ''
                }
              >
                {col.header}
                {sortConfig.key === col.accessor && (
                  <span className="sort-arrow">
                    {sortConfig.direction === 'asc' ? '▲' : '▼'}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="no-data">No data found</td>
            </tr>
          ) : (
            sortedData.map((row, idx) => (
              <tr key={idx}>
                {columns.map(col => (
                  <td key={col.accessor}>{row[col.accessor]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
