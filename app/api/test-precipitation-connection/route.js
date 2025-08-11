import sql from 'mssql';

// Azure SQL Database configuration for PrecipitationDb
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

// GET handler to test PrecipitationDb connection
export async function GET() {
  try {
    console.log('🔄 Testing connection to PrecipitationDB...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Successfully connected to PrecipitationDB!');
    
    // Test a simple query
    const result = await sql.query('SELECT 1 as test_connection');
    console.log('✅ Query executed successfully:', result.recordset);
    
    // Test if precipitation tables exist
    const tablesResult = await sql.query(`
      SELECT TABLE_NAME 
      FROM INFORMATION_SCHEMA.TABLES 
      WHERE TABLE_TYPE = 'BASE TABLE' 
      AND TABLE_NAME LIKE 'Precipitation_%'
    `);
    console.log('✅ Available precipitation tables:', tablesResult.recordset);
    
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
      message: 'PrecipitationDB connection successful!',
      data: result.recordset,
      availableTables: tablesResult.recordset,
      allTables: allTablesResult.recordset,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ PrecipitationDB connection test failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to connect to PrecipitationDB',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
