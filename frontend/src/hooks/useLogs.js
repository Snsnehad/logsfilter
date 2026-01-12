import { useState, useEffect, useCallback } from 'react';
import { logService } from '../services/logService';

export const useLogs = (filters) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await logService.getLogs(filters);
        setLogs(data);
      } catch (err) {
        setError(err.message);
        setLogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [
    filters.level,
    filters.message,
    filters.resourceId,
    filters.traceId,
    filters.timestamp_start,
    filters.timestamp_end
  ]);  

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await logService.getLogs(filters);
      setLogs(data);
    } catch (err) {
      setError(err.message);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  return { logs, loading, error, refetch };
};