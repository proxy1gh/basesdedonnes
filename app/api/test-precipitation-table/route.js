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

// GET handler to test a specific precipitation table
export async function GET() {
  try {
    console.log('🔄 Testing Precipitation_2019 table...');
    
    // Test connection
    await sql.connect(config);
    console.log('✅ Connected to PrecipitationDB!');
    
    // Test if Precipitation_2019 table exists and has data
    const result = await sql.query(`
      SELECT TOP 5 
        ProvinceCode,
        ProvinceName,
        AnnualPrecipitationMM
      FROM Precipitation_2019
    `);
    
    console.log('✅ Sample data from Precipitation_2019:', result.recordset);
    
    // Test count of records
    const countResult = await sql.query(`
      SELECT COUNT(*) as total_records FROM Precipitation_2019
    `);
    
    console.log('✅ Total records in Precipitation_2019:', countResult.recordset[0].total_records);
    
    // Close connection
    await sql.close();
    console.log('✅ Connection closed successfully');
    
    return Response.json({
      success: true,
      message: 'Precipitation_2019 table test successful!',
      sampleData: result.recordset,
      totalRecords: countResult.recordset[0].total_records,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Precipitation table test failed:', error);
    
    return Response.json(
      { 
        success: false, 
        error: 'Failed to test precipitation table',
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    );
  }
}
