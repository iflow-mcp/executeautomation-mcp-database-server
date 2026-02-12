const fs = require('fs');
const path = require('path');

// Create test data directory
const testDir = path.join(__dirname, 'test_data');
if (!fs.existsSync(testDir)) {
  fs.mkdirSync(testDir, { recursive: true });
}

// Create a simple test database file
const testDbPath = path.join(testDir, 'test.db');
fs.writeFileSync(testDbPath, '');

console.log('Test database created at:', testDbPath);