const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_FILE = path.join(__dirname, 'logs.json');

app.use(cors());
app.use(express.json());

async function initDatabase() {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify({ logs: [] }, null, 2));
    console.log('Database file created');
  }
}

async function readLogs() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    console.log(data)
    return JSON.parse(data).logs;
  } catch (error) {
    console.error('Error reading logs:', error);
    return [];
  }
}


async function writeLogs(logs) {
  try {
    await fs.writeFile(DB_FILE, JSON.stringify({ logs }, null, 2));
  } catch (error) {
    console.error('Error writing logs:', error);
    throw error;
  }
}


function validateLogEntry(log) {
  const requiredFields = ['level', 'message', 'resourceId', 'timestamp', 'traceId', 'spanId', 'commit', 'metadata'];
  const validLevels = ['error', 'warn', 'info', 'debug'];
  
  for (const field of requiredFields) {
    if (!(field in log)) {
      return { valid: false, error: `Missing required field: ${field}` };
    }
  }
  
  if (!validLevels.includes(log.level)) {
    return { valid: false, error: `Invalid level. Must be one of: ${validLevels.join(', ')}` };
  }
  
  if (typeof log.message !== 'string') {
    return { valid: false, error: 'Message must be a string' };
  }
  
  if (typeof log.resourceId !== 'string') {
    return { valid: false, error: 'ResourceId must be a string' };
  }
  
  if (typeof log.metadata !== 'object' || log.metadata === null) {
    return { valid: false, error: 'Metadata must be an object' };
  }
  

  const date = new Date(log.timestamp);
  if (isNaN(date.getTime())) {
    return { valid: false, error: 'Invalid timestamp format. Must be ISO 8601' };
  }
  
  return { valid: true };
}

function filterLogs(logs, filters) {
  console.log(logs)
  return logs.filter(log => {
    if (filters.level && log.level !== filters.level) {
      return false;
    }
    
    if (filters.message && !log.message.toLowerCase().includes(filters.message.toLowerCase())) {
      return false;
    }
    
    if (filters.resourceId && log.resourceId !== filters.resourceId) {
      return false;
    }
    
    if (filters.traceId && log.traceId !== filters.traceId) {
      return false;
    }
    
    if (filters.spanId && log.spanId !== filters.spanId) {
      return false;
    }
    
    if (filters.commit && log.commit !== filters.commit) {
      return false;
    }
    
    if (filters.timestamp_start) {
      const logTime = new Date(log.timestamp).getTime();
      const startTime = new Date(filters.timestamp_start).getTime();
      if (logTime < startTime) {
        return false;
      }
    }
    
    if (filters.timestamp_end) {
      const logTime = new Date(log.timestamp).getTime();
      const endTime = new Date(filters.timestamp_end).getTime();
      if (logTime > endTime) {
        return false;
      }
    }
    
    return true;
  });
}

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Log Ingestion API is running' });
});

app.post('/logs', async (req, res) => {
  try {
    const logEntry = req.body;
    
    const validation = validateLogEntry(logEntry);
    if (!validation.valid) {
      return res.status(400).json({ 
        error: 'Bad Request', 
        message: validation.error 
      });
    }
    
    const logs = await readLogs();
    
    logs.push(logEntry);
    
    await writeLogs(logs);
    
    res.status(201).json(logEntry);
  } catch (error) {
    console.error('Error ingesting log:', error);
    res.status(500).json({ 
      error: 'Internal Server Error', 
      message: 'Failed to ingest log entry' 
    });
  }
});

app.get('/logs', async (req, res) => {
  try {
    let logs = await readLogs();
    const filters = {
      level: req.query.level,
      message: req.query.message,
      resourceId: req.query.resourceId,
      traceId: req.query.traceId,
      spanId: req.query.spanId,
      commit: req.query.commit,
      timestamp_start: req.query.timestamp_start,
      timestamp_end: req.query.timestamp_end
    };
    
    logs = filterLogs(logs, filters);
    
    logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    res.json(logs);
  } catch (error) {
    console.error('Error querying logs:', error);
    res.status(500).json({ 
      error: 'Internal Server Error', 
      message: 'Failed to retrieve logs' 
    });
  }
});

async function startServer() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`Log Ingestion API server running on http://localhost:${PORT}`);
  });
}

startServer();
