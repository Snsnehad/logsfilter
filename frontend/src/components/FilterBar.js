import React, { useState } from 'react';
import './FilterBar.css';

function FilterBar({ onFilterChange, onClearFilters }) {
  // Store the datetime-local format in state (not ISO)
  const [localFilters, setLocalFilters] = useState({
    level: '',
    message: '',
    resourceId: '',
    traceId: '',
    timestamp_start: '',
    timestamp_end: '',
  });

  const handleInputChange = (field, value) => {
    const newLocalFilters = { ...localFilters, [field]: value };
    setLocalFilters(newLocalFilters);
    
    // Convert to ISO format for the parent component
    const apiFilters = {
      ...newLocalFilters,
      timestamp_start: newLocalFilters.timestamp_start 
        ? new Date(newLocalFilters.timestamp_start).toISOString() 
        : '',
      timestamp_end: newLocalFilters.timestamp_end 
        ? new Date(newLocalFilters.timestamp_end).toISOString() 
        : '',
    };
    
    onFilterChange(apiFilters);
  };

  const handleClear = () => {
    const clearedFilters = {
      level: '',
      message: '',
      resourceId: '',
      traceId: '',
      timestamp_start: '',
      timestamp_end: '',
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  return (
    <div className="filter-bar">
      <div className="filter-header">
        <h2>Filter Logs</h2>
        <button 
          className="clear-button" 
          onClick={handleClear}
          title="Clear all filters"
        >
          Clear Filters
        </button>
      </div>
      
      <div className="filter-grid">
        <div className="filter-group">
          <label htmlFor="message-search">Search Message</label>
          <input
            id="message-search"
            type="text"
            placeholder="Search in log messages..."
            value={localFilters.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="level-select">Log Level</label>
          <select
            id="level-select"
            value={localFilters.level}
            onChange={(e) => handleInputChange('level', e.target.value)}
            className="filter-select"
          >
            <option value="">All Levels</option>
            <option value="error">Error</option>
            <option value="warn">Warning</option>
            <option value="info">Info</option>
            <option value="debug">Debug</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="resource-id">Resource ID</label>
          <input
            id="resource-id"
            type="text"
            placeholder="e.g., server-1234"
            value={localFilters.resourceId}
            onChange={(e) => handleInputChange('resourceId', e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="trace-id">Trace ID</label>
          <input
            id="trace-id"
            type="text"
            placeholder="e.g., abc-xyz-123"
            value={localFilters.traceId}
            onChange={(e) => handleInputChange('traceId', e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="start-date">Start Date/Time</label>
          <input
            id="start-date"
            type="datetime-local"
            value={localFilters.timestamp_start}
            onChange={(e) => handleInputChange('timestamp_start', e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="end-date">End Date/Time</label>
          <input
            id="end-date"
            type="datetime-local"
            value={localFilters.timestamp_end}
            onChange={(e) => handleInputChange('timestamp_end', e.target.value)}
            className="filter-input"
          />
        </div>
      </div>
    </div>
  );
}

export default FilterBar;