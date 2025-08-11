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

// GET handler for pollution statistics
export async function GET() {
  try {
    const query = `
      WITH AllData AS (
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2019
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2020
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2021
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2022
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2023
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AverageCO2 FROM Pollution_2024
      ),
      AvgByProvince AS (
          SELECT ProvinceCode, ProvinceName, AVG(AverageCO2) AS AVG_CO2
          FROM AllData
          GROUP BY ProvinceCode, ProvinceName
      ),
      MostPolluted AS (
          SELECT TOP 1 WITH TIES 'Plus polluée' AS Type, ProvinceCode, ProvinceName, AVG_CO2
          FROM AvgByProvince
          ORDER BY AVG_CO2 DESC
      ),
      LeastPolluted AS (
          SELECT TOP 1 WITH TIES 'Moins polluée' AS Type, ProvinceCode, ProvinceName, AVG_CO2
          FROM AvgByProvince
          ORDER BY AVG_CO2 ASC
      )
      SELECT * FROM MostPolluted
      UNION ALL
      SELECT * FROM LeastPolluted;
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
        error: 'Failed to fetch pollution data',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
