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

// GET handler for temperature statistics by province
export async function GET() {
  try {
    const query = `
      WITH AllYears AS (
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2019
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2020
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2021
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2022
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2023
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AvgTempC FROM Temperature_2024
      ),
      AvgByProvince AS (
          SELECT ProvinceCode, ProvinceName, AVG(AvgTempC) AS Moyenne_Temperature
          FROM AllYears
          GROUP BY ProvinceCode, ProvinceName
      ),
      MaxProvince AS (
          SELECT TOP 1 'Plus chaude' AS Type, ProvinceCode, ProvinceName, Moyenne_Temperature
          FROM AvgByProvince
          ORDER BY Moyenne_Temperature DESC
      ),
      MinProvince AS (
          SELECT TOP 1 'Moins chaude' AS Type, ProvinceCode, ProvinceName, Moyenne_Temperature
          FROM AvgByProvince
          ORDER BY Moyenne_Temperature ASC
      )
      SELECT * FROM MaxProvince
      UNION ALL
      SELECT * FROM MinProvince;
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
        error: 'Failed to fetch temperature data',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
