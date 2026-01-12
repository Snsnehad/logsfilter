import { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar';
import LogList from './components/LogList';
import { fetchLogs } from './services/api';
import {useDebounce} from './hooks/useDebounce';

function App() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    level: '',
    message: '',
    resourceId: '',
    timestamp_start: '',
    timestamp_end: '',
  });

  const debouncedMessage = useDebounce(filters.message, 500);

  useEffect(() => {
    const loadLogs = async () => {
      setLoading(true);
      setError(null);

      try {
        const apiFilters = {
          level: filters.level,
          message: debouncedMessage,
          resourceId: filters.resourceId,
        };

        if (filters.timestamp_start) {
          apiFilters.timestamp_start = new Date(filters.timestamp_start).toISOString();
        }
        if (filters.timestamp_end) {
          apiFilters.timestamp_end = new Date(filters.timestamp_end).toISOString();
        }

        const data = await fetchLogs(apiFilters);
        setLogs(data);
      } catch (err) {
        setError(err.message);
        console.error('Failed to load logs:', err);
      } finally {
        setLoading(false);
      }
    };

    loadLogs();
  }, [
    filters.level,
    filters.resourceId,
    filters.timestamp_start,
    filters.timestamp_end,
    debouncedMessage, 
  ]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      level: '',
      message: '',
      resourceId: '',
      timestamp_start: '',
      timestamp_end: '',
    });
  };

  const handleRefresh = async () => {
    setLoading(true);
    setError(null);

    try {
      const apiFilters = {
        level: filters.level,
        message: filters.message,
        resourceId: filters.resourceId,
      };

      if (filters.timestamp_start) {
        apiFilters.timestamp_start = new Date(filters.timestamp_start).toISOString();
      }
      if (filters.timestamp_end) {
        apiFilters.timestamp_end = new Date(filters.timestamp_end).toISOString();
      }

      const data = await fetchLogs(apiFilters);
      setLogs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
     <header className="app-header">
  <div className="container header-content">
    <div className="header-text">
      <h1>Log Ingestion & Query System</h1>
      <p className="subtitle">
        Search, filter and analyze application logs in real time
      </p>
    </div>

    <button
      onClick={handleRefresh}
      className="btn-refresh"
      disabled={loading}
    >
      {loading ? 'Refreshing…' : 'Refresh Logs'}
    </button>
  </div>
</header>

<main className="app-main">
  <div className="container">
    <FilterBar
      onFilterChange={handleFilterChange}
      onClearFilters={handleClearFilters}
    />
    <LogList logs={logs} loading={loading} error={error} />
  </div>
</main>

<footer className="app-footer">
  <div className="container">
    <p>Full-Stack Log Management System · React & Node.js</p>
  </div>
</footer>

    </div>
  );
}

export default App;
