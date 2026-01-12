import React from 'react';
import LogEntry from './LogEntry';
import './LogList.css';

const LogList = ({ logs, loading, error }) => {
  if (loading) {
    return (
      <div className="log-list-status">
        <div className="loading-spinner"></div>
        <p>Loading logs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="log-list-status error">
        <div className="error-icon">⚠</div>
        <p>Error loading logs: {error}</p>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="log-list-status empty">
        <div className="empty-icon">📋</div>
        <p>No logs found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="log-list">
      <div className="log-list-header">
        <h3>Results ({logs.length} {logs.length === 1 ? 'log' : 'logs'})</h3>
      </div>
      <div className="log-entries">
        {logs.map((log, index) => (
          <LogEntry key={`${log.timestamp}-${index}`} log={log} />
        ))}
      </div>
    </div>
  );
};

export default LogList;
