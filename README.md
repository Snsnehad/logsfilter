# Log Ingestion and Querying System

A full-stack application for ingesting, storing, and querying application logs. Built with Node.js/Express backend and React frontend.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Design Decisions](#design-decisions)
- [Project Structure](#project-structure)

## 🎯 Overview

This system provides a complete solution for log management, allowing developers to:
- Ingest logs via a RESTful API
- Store logs persistently in a JSON file
- Query and filter logs through an intuitive web interface
- View logs with visual cues based on severity levels

## ✨ Features

### Backend
- RESTful API built with Express.js
- JSON file-based persistence (no external database required)
- Complete request validation and error handling
- Support for multiple simultaneous filters
- Reverse chronological sorting by default

### Frontend
- Clean, modern React interface
- Real-time search with debouncing
- Multiple filter options:
  - Full-text search on log messages
  - Filter by log level (error, warn, info, debug)
  - Filter by resource ID
  - Filter by trace ID
  - Date/time range filtering
- Visual distinction for log levels (color-coded)
- Expandable log entries to view full details
- Responsive design
- Loading states and error handling

## 🏗️ Architecture

### Backend Stack
- **Node.js**: Runtime environment
- **Express.js**: Web framework for API routes
- **File System (fs)**: Native module for JSON file operations
- **CORS**: Cross-origin resource sharing middleware

### Frontend Stack
- **React 18**: UI library with functional components
- **React Hooks**: useState, useEffect, custom hooks
- **Native Fetch API**: For HTTP requests
- **CSS3**: Styling with modern layouts

### Data Flow
1. Frontend sends filter parameters to backend API
2. Backend reads logs from JSON file
3. Backend applies filters using JavaScript array methods
4. Backend returns filtered, sorted results
5. Frontend displays results with visual formatting

## 📦 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd log-system
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ▶️ Running the Application

### Option 1: Run Both Servers Separately

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
```
The backend API will start on `http://localhost:3001`

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm start
```
The frontend will start on `http://localhost:3000` and automatically open in your browser.

### Option 2: Development Mode with Auto-Reload

**Backend with auto-reload:**
```bash
cd backend
npm run dev
```

**Frontend (already has hot-reload):**
```bash
cd frontend
npm start
```

## 📡 API Documentation

### Base URL
```
http://localhost:3001
```

### Endpoints

#### POST /logs
Ingest a new log entry.

**Request Body:**
```json
{
  "level": "error",
  "message": "Failed to connect to database",
  "resourceId": "server-1234",
  "timestamp": "2023-09-15T08:00:00Z",
  "traceId": "abc-xyz-123",
  "spanId": "span-456",
  "commit": "5e5342f",
  "metadata": {
    "parentResourceId": "server-5678"
  }
}
```

**Success Response (201 Created):**
Returns the created log object.

**Error Response (400 Bad Request):**
```json
{
  "error": "Bad Request",
  "message": "Missing required field: level"
}
```

#### GET /logs
Query logs with optional filters.

**Query Parameters:**
- `level` (string): Filter by log level (error, warn, info, debug)
- `message` (string): Full-text search in log messages (case-insensitive)
- `resourceId` (string): Filter by resource ID
- `traceId` (string): Filter by trace ID
- `spanId` (string): Filter by span ID
- `commit` (string): Filter by commit hash
- `timestamp_start` (string): ISO 8601 timestamp for range start
- `timestamp_end` (string): ISO 8601 timestamp for range end

**Example Request:**
```
GET /logs?level=error&message=database&timestamp_start=2023-09-15T00:00:00Z
```

**Success Response (200 OK):**
```json
[
  {
    "level": "error",
    "message": "Failed to connect to database",
    "resourceId": "server-1234",
    "timestamp": "2023-09-15T08:00:00Z",
    "traceId": "abc-xyz-123",
    "spanId": "span-456",
    "commit": "5e5342f",
    "metadata": {
      "parentResourceId": "server-5678"
    }
  }
]
```

## 📁 Project Structure

```
log-system/
├── backend/
│   ├── server.js           # Main server file with API routes
│   ├── package.json        # Backend dependencies
│   ├── logs.json          # Data persistence file (created on first run)
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.js      # Filter controls component
│   │   │   ├── FilterBar.css
│   │   │   ├── LogEntry.js       # Individual log display
│   │   │   ├── LogEntry.css
│   │   │   ├── LogList.js        # Log list container
│   │   │   └── LogList.css
│   │   ├── hooks/
│   │   │   ├── useDebounce.js    # Debounce hook
│   │   │   └── useLogs.js        # Log fetching hook
│   │   ├── services/
│   │   │   └── logService.js     # API client
│   │   ├── App.js                # Main app component
│   │   ├── App.css
│   │   ├── index.js              # React entry point
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
│
└── README.md              # This file
```


## 🔧 Troubleshooting

### Port Already in Use
If port 3001 or 3000 is already in use:

**Backend:**
```bash
PORT=3002 npm start
```
Then update `frontend/src/services/logService.js` with the new port.

**Frontend:**
```bash
PORT=3001 npm start
```


### Empty Logs
If no logs appear:
- Check that `backend/logs.json` exists and contains data
- Try ingesting a sample log via POST request
- Check browser console for errors


## 👤 Author

Full-Stack Developer Assessment Submission
