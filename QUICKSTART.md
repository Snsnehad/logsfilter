# Quick Start Guide

Get the Log Ingestion and Querying System up and running in 5 minutes!

## 🚀 Quick Setup

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 2: Seed Sample Data (Optional)

```bash
cd backend
npm run seed
```

This creates a `logs.json` file with 10 sample log entries for testing.

### Step 3: Start the Backend

```bash
# From the backend directory
npm start
```

You should see: `Log Ingestion API server running on http://localhost:3001`

### Step 4: Start the Frontend

Open a new terminal:

```bash
# From the frontend directory
npm start
```

The app will automatically open at `http://localhost:3000`

## 🎮 Try It Out

### Using the Web Interface

1. **View All Logs**: The interface loads with all logs displayed
2. **Filter by Level**: Select "Error" from the Log Level dropdown
3. **Search Messages**: Type "database" in the Search Message field
4. **Filter by Resource**: Enter "server-1234" in the Resource ID field
5. **Date Range**: Select start and end dates to filter by time
6. **Clear Filters**: Click "Clear Filters" to reset

### Using the API

Test the API directly with curl:

```bash
# Get all logs
curl http://localhost:3001/logs

# Get only error logs
curl "http://localhost:3001/logs?level=error"

# Ingest a new log
curl -X POST http://localhost:3001/logs \
  -H "Content-Type: application/json" \
  -d '{
    "level": "error",
    "message": "Test error message",
    "resourceId": "test-server",
    "timestamp": "2024-01-12T12:00:00Z",
    "traceId": "test-trace",
    "spanId": "test-span",
    "commit": "abc123",
    "metadata": {}
  }'
```

