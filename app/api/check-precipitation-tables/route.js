import sql from 'mssql';

// Azure SQL Database configuration
const config = {
  user: 'sqladmin',
  password: 'SchoolProject1',
  server: 'canadastats.database.windows.net',
  database: 'PrecipitationDB',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

// GET handler to check all precipitation tables
export async function GET() {
  try {
    console.log('🔄 Checking all precipitation tables...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Connected to PrecipitationDB!');
    
    // Get all tables that start with "Precipitation_"
    const tablesResult = await sql.query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_TYPE = 'BASE TABLE' 
      AND TABLE_NAME LIKE 'Precipitation_%'
      ORDER BY TABLE_NAME
    `);
    
    console.log('✅ Available precipitation tables:', tablesResult.recordset);
    
    // Test each table to see if it has data
    const tableTests = [];
    for (const table of tablesResult.recordset) {
      try {
        const countResult = await sql.query(`
          SELECT COUNT(*) as record_count FROM ${table.TABLE_NAME}
        `);
        tableTests.push({
          tableName: table.TABLE_NAME,
          recordCount: countResult.recordset[0].record_count,
          status: 'OK'
        });
      } catch (error) {
        tableTests.push({
          tableName: table.TABLE_NAME,
          recordCount: 0,
          status: 'ERROR',
          error: error.message
        });
      }
    }
    
    // Close connection
    await sql.close();
    console.log('✅ Connection closed successfully');
    
    return Response.json({
      success: true,
      message: 'Precipitation tables check completed!',
      availableTables: tablesResult.recordset,
      tableTests: tableTests,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Precipitation tables check failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to check precipitation tables',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
