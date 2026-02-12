import { DbAdapter } from "./adapter.js";

/**
 * Mock database adapter for testing without a real database
 */
export class MockAdapter implements DbAdapter {
  private dbPath: string;

  constructor(dbPath: string = ":memory:") {
    this.dbPath = dbPath;
  }

  /**
   * Initialize the mock database connection
   */
  async init(): Promise<void> {
    console.error("[INFO] Using mock database adapter for testing");
  }

  /**
   * Execute a SQL query and get all results
   * @param query SQL query to execute
   * @param params Query parameters
   * @returns Promise with mock query results
   */
  async all(query: string, params: any[] = []): Promise<any[]> {
    const lowerQuery = query.toLowerCase();
    
    // Mock list tables
    if (lowerQuery.includes('sqlite_master') && lowerQuery.includes('table')) {
      return [
        { name: 'users' },
        { name: 'products' },
        { name: 'orders' }
      ];
    }
    
    // Mock describe table
    if (lowerQuery.includes('pragma table_info')) {
      return [
        { cid: 0, name: 'id', type: 'INTEGER', notnull: 1, dflt_value: null, pk: 1 },
        { cid: 1, name: 'name', type: 'TEXT', notnull: 0, dflt_value: null, pk: 0 },
        { cid: 2, name: 'email', type: 'TEXT', notnull: 0, dflt_value: null, pk: 0 }
      ];
    }
    
    // Mock select query
    if (lowerQuery.includes('select')) {
      if (lowerQuery.includes('users')) {
        return [
          { id: 1, name: 'John Doe', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ];
      }
      return [];
    }
    
    return [];
  }

  /**
   * Execute a SQL query that modifies data
   * @param query SQL query to execute
   * @param params Query parameters
   * @returns Promise with result info
   */
  async run(query: string, params: any[] = []): Promise<{ changes: number, lastID: number }> {
    return { changes: 1, lastID: 100 };
  }

  /**
   * Execute multiple SQL statements
   * @param query SQL statements to execute
   * @returns Promise that resolves when execution completes
   */
  async exec(query: string): Promise<void> {
    // Mock execution
  }

  /**
   * Close the database connection
   */
  async close(): Promise<void> {
    console.error("[INFO] Mock database closed");
  }

  /**
   * Get database metadata
   */
  getMetadata(): { name: string, type: string, path?: string, server?: string, database?: string } {
    return {
      name: "Mock Database",
      type: "mock",
      path: this.dbPath
    };
  }

  /**
   * Get database-specific query for listing tables
   */
  getListTablesQuery(): string {
    return "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'";
  }

  /**
   * Get database-specific query for describing a table
   * @param tableName Table name
   */
  getDescribeTableQuery(tableName: string): string {
    return `PRAGMA table_info(${tableName})`;
  }
}