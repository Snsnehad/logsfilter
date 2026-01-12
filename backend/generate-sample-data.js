const fs = require('fs');
const path = require('path');

const LOGS_FILE = path.join(__dirname, 'logs.json');

function generateSampleLogs() {
  const levels = ['error', 'warn', 'info', 'debug'];
  const resourceIds = ['server-1234', 'server-5678', 'server-9012', 'api-gateway-01', 'database-primary'];
  const messages = [
    'Database connection failed',
    'API request timeout',
    'User authentication successful',
    'Cache miss for key user:12345',
    'Memory usage above threshold',
    'Failed to connect to external service',
    'Request processed successfully',
    'Invalid input parameter received',
    'Background job completed',
    'Rate limit exceeded for client',
    'Configuration reloaded',
    'Health check passed',
    'Disk space running low',
    'New deployment detected',
    'Session expired for user'
  ];

  const logs = [];
  const now = new Date();

  for (let i = 0; i < 50; i++) {
    const timestamp = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000); // Random time within last 7 days
    
    const log = {
      level: levels[Math.floor(Math.random() * levels.length)],
      message: messages[Math.floor(Math.random() * messages.length)],
      resourceId: resourceIds[Math.floor(Math.random() * resourceIds.length)],
      timestamp: timestamp.toISOString(),
      traceId: `trace-${Math.random().toString(36).substring(2, 15)}`,
      spanId: `span-${Math.random().toString(36).substring(2, 15)}`,
      commit: Math.random().toString(36).substring(2, 9),
      metadata: {
        parentResourceId: resourceIds[Math.floor(Math.random() * resourceIds.length)],
        userId: `user-${Math.floor(Math.random() * 1000)}`,
        requestPath: `/api/v1/${['users', 'orders', 'products', 'auth'][Math.floor(Math.random() * 4)]}`
      }
    };

    logs.push(log);
  }

  logs.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  return logs;
}

const sampleLogs = generateSampleLogs();
fs.writeFileSync(LOGS_FILE, JSON.stringify(sampleLogs, null, 2));

console.log(`Generated ${sampleLogs.length} sample log entries in ${LOGS_FILE}`);
console.log('\nSample log levels distribution:');
const distribution = sampleLogs.reduce((acc, log) => {
  acc[log.level] = (acc[log.level] || 0) + 1;
  return acc;
}, {});
console.log(distribution);
