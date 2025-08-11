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

// Function to execute SQL queries
async function executeQuery(query) {
  try {
    console.log('🔄 Connecting to Azure SQL Database...');
    await sql.connect(config);
    console.log('✅ Connected to Azure SQL Database!');
    const result = await sql.query(query);
    return result.recordset;
  } catch (err) {
    console.error('❌ SQL Error:', err);
    throw err;
  } finally {
    await sql.close();
  }
}

// GET handler for precipitation statistics by year
export async function GET() {
  try {
    const query = `
      WITH YearData AS (
          SELECT '2019' AS [Year], AVG(AnnualPrecipitationMM) AS AVG_Precip FROM Precipitation_2019
          UNION ALL
          SELECT '2020', AVG(AnnualPrecipitationMM) FROM Precipitation_2020
          UNION ALL
          SELECT '2021', AVG(AnnualPrecipitationMM) FROM Precipitation_2021
          UNION ALL
          SELECT '2022', AVG(AnnualPrecipitationMM) FROM Precipitation_2022
          UNION ALL
          SELECT '2023', AVG(AnnualPrecipitationMM) FROM Precipitation_2023
          UNION ALL
          SELECT '2024', AVG(AnnualPrecipitationMM) FROM Precipitation_2024
      ),
      MaxYear AS (
          SELECT TOP 1 'Plus pluvieuse' AS Type, [Year], AVG_Precip AS Moyenne_Precipitation
          FROM YearData
          ORDER BY AVG_Precip DESC
      ),
      MinYear AS (
          SELECT TOP 1 'Moins pluvieuse' AS Type, [Year], AVG_Precip AS Moyenne_Precipitation
          FROM YearData
          ORDER BY AVG_Precip ASC
      )
      SELECT * FROM MaxYear
      UNION ALL
      SELECT * FROM MinYear;
    `;

    const result = await executeQuery(query);
    
    return Response.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('API Error:', error);
    return Response.json(
      { 
        success: false, 
        error: 'Failed to fetch precipitation year data',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
