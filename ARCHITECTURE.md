# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    React Frontend                       │ │
│  │                   (Port 3000)                           │ │
│  │                                                          │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │ │
│  │  │  FilterBar   │  │   LogList    │  │   LogEntry   │ │ │
│  │  │  Component   │  │  Component   │  │  Component   │ │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │ │
│  │                                                          │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │         Services & Hooks Layer                   │  │ │
│  │  │  - logService.js (API client)                    │  │ │
│  │  │  - useLogs.js (Data fetching)                    │  │ │
│  │  │  - useDebounce.js (Performance)                  │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              │ (fetch API)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Express.js Backend                         │
│                     (Port 3001)                              │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    API Layer                            │ │
│  │                                                          │ │
│  │  POST /logs    - Ingest new log entry                  │ │
│  │  GET  /logs    - Query logs with filters               │ │
│  │                                                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                              │                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │               Business Logic Layer                      │ │
│  │                                                          │ │
│  │  - validateLogEntry()  - Schema validation             │ │
│  │  - filterLogs()        - Multi-filter logic            │ │
│  │  - Sorting             - Timestamp ordering            │ │
│  │                                                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                              │                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              Data Persistence Layer                     │ │
│  │                                                          │ │
│  │  - readLogs()   - Read from JSON file                  │ │
│  │  - writeLogs()  - Write to JSON file                   │ │
│  │  - initDatabase() - Initialize on startup              │ │
│  │                                                          │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ File I/O
                              ▼
                    ┌──────────────────┐
                    │   logs.json      │
                    │  (JSON Database) │
                    └──────────────────┘
```

## Component Architecture (Frontend)

```
App
├── FilterBar
│   ├── Message Search Input (debounced)
│   ├── Level Dropdown
│   ├── Resource ID Input
│   ├── Trace ID Input
│   ├── Timestamp Range Inputs
│   └── Clear Filters Button
│
└── LogList
    ├── Loading State
    ├── Error State
    ├── Empty State
    └── LogEntry (multiple)
        ├── Log Header
        │   ├── Level Badge
        │   ├── Timestamp
        │   ├── Resource ID
        │   └── Expand Button
        ├── Message
        └── Details (expandable)
            ├── Trace ID
            ├── Span ID
            ├── Commit Hash
            └── Metadata
```

## Data Flow

### Query Flow (GET /logs)

```
1. User interacts with FilterBar
   │
   ├─► FilterBar updates state
   │
   ├─► useDebounce delays message filter (500ms)
   │
   ├─► useLogs hook detects filter change
   │
   ├─► logService.getLogs() called
   │
   ├─► HTTP GET request to backend
   │
   └─► Backend processes request
       │
       ├─► Read logs from logs.json
       │
       ├─► Apply filters sequentially:
       │   ├─► Level filter
       │   ├─► Message search (case-insensitive)
       │   ├─► Resource ID filter
       │   ├─► Trace ID filter
       │   ├─► Timestamp range filter
       │   └─► Other filters...
       │
       ├─► Sort by timestamp (newest first)
       │
       └─► Return filtered array

2. Frontend receives response
   │
   ├─► useLogs hook updates state
   │
   └─► LogList renders filtered logs
       │
       └─► Each LogEntry renders with proper styling
```

### Ingestion Flow (POST /logs)

```
1. External system sends POST request
   │
   ├─► Backend receives log entry
   │
   ├─► validateLogEntry() checks:
   │   ├─► All required fields present
   │   ├─► Level is valid (error/warn/info/debug)
   │   ├─► Data types are correct
   │   └─► Timestamp is valid ISO 8601
   │
   ├─► Read existing logs from file
   │
   ├─► Append new log to array
   │
   ├─► Write updated array to logs.json
   │
   └─► Return 201 Created with log data

2. Client can query to see new log
```

## Filter Logic

All filters use **AND logic** - logs must match ALL specified filters:

```javascript
Filter Evaluation:
  log matches level? ─┐
                       ├─► AND ─┐
  log matches message? ┘       │
                                ├─► AND ─┐
  log matches resourceId? ─────┘        │
                                         ├─► AND ─┐
  log matches traceId? ─────────────────┘        │
                                                  ├─► Result
  log in timestamp range? ────────────────────────┘
```

## State Management

```
React Component State Flow:
  
  App Component (State Owner)
  │
  ├─► filters: {
  │     message: string
  │     level: string
  │     resourceId: string
  │     traceId: string
  │     timestamp_start: string
  │     timestamp_end: string
  │   }
  │
  ├─► Passed to FilterBar (updates via onChange)
  │
  └─► Passed to useLogs hook (triggers API calls)
      │
      └─► Returns: { logs, loading, error }
          │
          └─► Passed to LogList (renders UI)
```

## Performance Optimizations

1. **Debouncing**: Text search waits 500ms after user stops typing
2. **In-memory filtering**: All filtering done in Node.js (no database overhead)
3. **Lazy expansion**: Log details only rendered when expanded
4. **Efficient rendering**: React keys prevent unnecessary re-renders

## Security Considerations

1. **Input Validation**: All log entries validated before storage
2. **CORS**: Configured to allow frontend origin
3. **Error Handling**: Sensitive errors not exposed to client
4. **No Authentication**: Not implemented (out of scope)

## Scalability Notes

Current limitations and potential improvements:

| Aspect | Current | Production Solution |
|--------|---------|---------------------|
| Storage | JSON file | Database (PostgreSQL, MongoDB) |
| Concurrency | No lock | Transaction management |
| Query Performance | O(n) filtering | Indexed database queries |
| Real-time Updates | Polling | WebSockets or Server-Sent Events |
| Scaling | Single instance | Load balancer + multiple instances |

