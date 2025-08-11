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

// GET handler to test a simple precipitation query
export async function GET() {
  try {
    console.log('🔄 Testing simple precipitation query...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Connected to PrecipitationDB!');
    
    // Test a simple query first
    const simpleResult = await sql.query(`
      SELECT '2019' AS [Year], AVG(AnnualPrecipitationMM) AS AVG_Precip 
      FROM Precipitation_2019
    `);
    
    console.log('✅ Simple query result:', simpleResult.recordset);
    
    // Test each table individually
    const tableTests = [];
    const years = ['2019', '2020', '2021', '2022', '2023', '2024'];
    
    for (const year of years) {
      try {
        const result = await sql.query(`
          SELECT '${year}' AS [Year], AVG(AnnualPrecipitationMM) AS AVG_Precip 
          FROM Precipitation_${year}
        `);
        tableTests.push({
          year: year,
          status: 'OK',
          result: result.recordset[0]
        });
      } catch (error) {
        tableTests.push({
          year: year,
          status: 'ERROR',
          error: error.message
        });
      }
    }
    
    console.log('✅ Individual table tests:', tableTests);
    
    // Close connection
    await sql.close();
    console.log('✅ Connection closed successfully');
    
    return Response.json({
      success: true,
      message: 'Precipitation query test successful!',
      simpleQueryResult: simpleResult.recordset,
      tableTests: tableTests,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Precipitation query test failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to test precipitation query',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
