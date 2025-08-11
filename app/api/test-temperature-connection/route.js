import sql from 'mssql';

// Azure SQL Database configuration for TemperatureDB
const config = {
  user: 'sqladmin',
  password: 'SchoolProject1',
  server: 'canadastats.database.windows.net',
  database: 'TemperatureDB',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

// GET handler to test TemperatureDB connection
export async function GET() {
  try {
    console.log('🔄 Testing connection to TemperatureDB...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Successfully connected to TemperatureDB!');
    
    // Test a simple query
    const result = await sql.query('SELECT 1 as test_connection');
    console.log('✅ Query executed successfully:', result.recordset);
    
    // Test if temperature tables exist
    const tablesResult = await sql.query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_TYPE = 'BASE TABLE' 
      AND TABLE_NAME LIKE 'Temperature_%'
    `);
    console.log('✅ Available temperature tables:', tablesResult.recordset);
    
    // Test if any tables exist at all
    const allTablesResult = await sql.query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_TYPE = 'BASE TABLE'
    `);
    console.log('✅ All available tables:', allTablesResult.recordset);
    
    // Close connection
    await sql.close();
    console.log('✅ Connection closed successfully');
    
    return Response.json({
      success: true,
      message: 'TemperatureDB connection successful!',
      data: result.recordset,
      availableTables: tablesResult.recordset,
      allTables: allTablesResult.recordset,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ TemperatureDB connection test failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to connect to TemperatureDB',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
