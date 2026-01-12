import React, { useState } from 'react';
import './LogEntry.css';

const LogEntry = ({ log }) => {
  const [expanded, setExpanded] = useState(false);
  
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  return (
    <div className={`log-entry log-level-${log.level}`}>
      <div className="log-header" onClick={() => setExpanded(!expanded)}>
        <div className="log-main-info">
          <span className={`log-level-badge ${log.level}`}>
            {log.level.toUpperCase()}
          </span>
          <span className="log-timestamp">{formatTimestamp(log.timestamp)}</span>
          <span className="log-resource-id">{log.resourceId}</span>
        </div>
        <button className="expand-button" aria-label={expanded ? 'Collapse' : 'Expand'}>
          {expanded ? '▼' : '▶'}
        </button>
      </div>
      
      <div className="log-message">{log.message}</div>
      
      {expanded && (
        <div className="log-details">
          <div className="detail-row">
            <span className="detail-label">Trace ID:</span>
            <span className="detail-value">{log.traceId}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Span ID:</span>
            <span className="detail-value">{log.spanId}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Commit:</span>
            <span className="detail-value">{log.commit}</span>
          </div>
          {log.metadata && Object.keys(log.metadata).length > 0 && (
            <div className="detail-row metadata">
              <span className="detail-label">Metadata:</span>
              <pre className="detail-value">{JSON.stringify(log.metadata, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LogEntry;
