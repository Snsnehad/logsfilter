import React from 'react';

function LogList({ logs, loading, error }) {
  const getLevelClass = (level) => {
    const levelClasses = {
      error: 'log-level-error',
      warn: 'log-level-warn',
      info: 'log-level-info',
      debug: 'log-level-debug',
    };
    return levelClasses[level] || 'log-level-default';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="log-list-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading logs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="log-list-container">
        <div className="error-state">
          <h3>Error Loading Logs</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="log-list-container">
        <div className="empty-state">
          <h3>No Logs Found</h3>
          <p>No log entries match your current filters. Try adjusting your search criteria.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="log-list-container">
      <div className="log-list-header">
        <h2>Log Entries ({logs.length})</h2>
      </div>

      <div className="log-list">
        {logs.map((log, index) => (
          <div key={index} className={`log-entry ${getLevelClass(log.level)}`}>
            <div className="log-header">
              <span className={`log-level-badge ${log.level}`}>
                {log.level.toUpperCase()}
              </span>
              <span className="log-timestamp">{formatTimestamp(log.timestamp)}</span>
              <span className="log-resource-id">{log.resourceId}</span>
            </div>

            <div className="log-message">{log.message}</div>

            <div className="log-details">
              <div className="log-detail-group">
                <span className="log-detail-label">Trace ID:</span>
                <span className="log-detail-value">{log.traceId}</span>
              </div>
              <div className="log-detail-group">
                <span className="log-detail-label">Span ID:</span>
                <span className="log-detail-value">{log.spanId}</span>
              </div>
              <div className="log-detail-group">
                <span className="log-detail-label">Commit:</span>
                <span className="log-detail-value">{log.commit}</span>
              </div>
            </div>

            {log.metadata && Object.keys(log.metadata).length > 0 && (
              <div className="log-metadata">
                <span className="log-detail-label">Metadata:</span>
                <pre className="metadata-content">
                  {JSON.stringify(log.metadata, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogList;
