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

// Helper function to execute queries
async function executeQuery(query) {
  try {
    await sql.connect(config);
    const result = await sql.query(query);
    return result.recordset;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  } finally {
    await sql.close();
  }
}

// GET handler for temperature statistics by year
export async function GET() {
  try {
    const query = `
      WITH YearData AS (
          SELECT '2019' AS [Year], AVG(AvgTempC) AS AVG_Temp FROM Temperature_2019
          UNION ALL
          SELECT '2020', AVG(AvgTempC) FROM Temperature_2020
          UNION ALL
          SELECT '2021', AVG(AvgTempC) FROM Temperature_2021
          UNION ALL
          SELECT '2022', AVG(AvgTempC) FROM Temperature_2022
          UNION ALL
          SELECT '2023', AVG(AvgTempC) FROM Temperature_2023
          UNION ALL
          SELECT '2024', AVG(AvgTempC) FROM Temperature_2024
      ),
      MaxYear AS (
          SELECT TOP 1 'Plus chaude' AS Type, [Year], AVG_Temp AS Moyenne_Temperature
          FROM YearData
          ORDER BY AVG_Temp DESC
      ),
      MinYear AS (
          SELECT TOP 1 'Moins chaude' AS Type, [Year], AVG_Temp AS Moyenne_Temperature
          FROM YearData
          ORDER BY AVG_Temp ASC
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
        error: 'Failed to fetch temperature year data',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
