import sql from 'mssql';

// Azure SQL Database configuration
const config = {
  user: 'sqladmin',
  password: 'SchoolProject1',
  server: 'canadastats.database.windows.net',
  database: 'PollutionDb',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

// GET handler to test database connection
export async function GET() {
  try {
    console.log('🔄 Testing connection to Azure SQL Database...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Successfully connected to Azure SQL Database!');
    
    // Test a simple query
    const result = await sql.query('SELECT 1 as test_connection');
    console.log('✅ Query executed successfully:', result.recordset);
    
    // Close connection
    await sql.close();
    console.log('✅ Connection closed successfully');
    
    return Response.json({
      success: true,
      message: 'Azure SQL Database connection successful!',
      data: result.recordset,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Connection test failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to connect to Azure SQL Database',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
