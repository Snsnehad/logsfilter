const fs = require('fs').promises;
const path = require('path');

const sampleLogs = [
  {
    level: "error",
    message: "Database connection timeout after 30 seconds",
    resourceId: "server-1234",
    timestamp: "2024-01-12T10:30:00Z",
    traceId: "trace-abc-123",
    spanId: "span-def-456",
    commit: "a1b2c3d",
    metadata: {
      errorCode: "DB_CONN_TIMEOUT",
      retryAttempt: 3
    }
  },
  {
    level: "warn",
    message: "High memory usage detected: 85% of available memory in use",
    resourceId: "server-1234",
    timestamp: "2024-01-12T10:25:00Z",
    traceId: "trace-xyz-789",
    spanId: "span-ghi-012",
    commit: "a1b2c3d",
    metadata: {
      memoryUsagePercent: 85,
      threshold: 80
    }
  },
  {
    level: "info",
    message: "User authentication successful",
    resourceId: "auth-service-5678",
    timestamp: "2024-01-12T10:20:00Z",
    traceId: "trace-auth-456",
    spanId: "span-auth-789",
    commit: "b2c3d4e",
    metadata: {
      userId: "user-12345",
      authMethod: "oauth2"
    }
  },
  {
    level: "error",
    message: "Failed to process payment: insufficient funds",
    resourceId: "payment-service-9012",
    timestamp: "2024-01-12T10:15:00Z",
    traceId: "trace-pay-111",
    spanId: "span-pay-222",
    commit: "c3d4e5f",
    metadata: {
      transactionId: "txn-98765",
      amount: 150.00,
      currency: "USD"
    }
  },
  {
    level: "debug",
    message: "Cache hit for user profile data",
    resourceId: "cache-service-3456",
    timestamp: "2024-01-12T10:10:00Z",
    traceId: "trace-cache-333",
    spanId: "span-cache-444",
    commit: "d4e5f6g",
    metadata: {
      cacheKey: "user:12345:profile",
      ttl: 3600
    }
  },
  {
    level: "warn",
    message: "API rate limit approaching: 95% of quota used",
    resourceId: "api-gateway-7890",
    timestamp: "2024-01-12T10:05:00Z",
    traceId: "trace-api-555",
    spanId: "span-api-666",
    commit: "e5f6g7h",
    metadata: {
      clientId: "client-abc",
      requestCount: 9500,
      limit: 10000
    }
  },
  {
    level: "info",
    message: "Scheduled backup completed successfully",
    resourceId: "backup-service-2345",
    timestamp: "2024-01-12T10:00:00Z",
    traceId: "trace-backup-777",
    spanId: "span-backup-888",
    commit: "f6g7h8i",
    metadata: {
      backupSize: "2.5GB",
      duration: "45s",
      destination: "s3://backups/daily"
    }
  },
  {
    level: "error",
    message: "Service health check failed: unable to reach dependent service",
    resourceId: "server-5678",
    timestamp: "2024-01-12T09:55:00Z",
    traceId: "trace-health-999",
    spanId: "span-health-000",
    commit: "g7h8i9j",
    metadata: {
      dependentService: "inventory-service",
      checkType: "http",
      responseTime: null
    }
  },
  {
    level: "info",
    message: "New user registration completed",
    resourceId: "user-service-4567",
    timestamp: "2024-01-12T09:50:00Z",
    traceId: "trace-reg-aaa",
    spanId: "span-reg-bbb",
    commit: "h8i9j0k",
    metadata: {
      userId: "user-67890",
      registrationMethod: "email",
      referralSource: "organic"
    }
  },
  {
    level: "debug",
    message: "SQL query executed successfully",
    resourceId: "database-primary",
    timestamp: "2024-01-12T09:45:00Z",
    traceId: "trace-db-ccc",
    spanId: "span-db-ddd",
    commit: "i9j0k1l",
    metadata: {
      queryType: "SELECT",
      executionTime: "12ms",
      rowsReturned: 150
    }
  }
];

async function seedDatabase() {
  const dbFile = path.join(__dirname, 'logs.json');
  
  try {
    const data = { logs: sampleLogs };
    await fs.writeFile(dbFile, JSON.stringify(data, null, 2));
    console.log('✅ Database seeded successfully with', sampleLogs.length, 'sample logs');
    console.log('📁 File location:', dbFile);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
