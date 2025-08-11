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

// GET handler for precipitation statistics by province
export async function GET() {
  try {
    const query = `
      WITH AllYears AS (
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2019
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2020
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2021
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2022
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2023
          UNION ALL
          SELECT ProvinceCode, ProvinceName, AnnualPrecipitationMM FROM Precipitation_2024
      ),
      AvgByProvince AS (
          SELECT ProvinceCode, ProvinceName, AVG(AnnualPrecipitationMM) AS Moyenne_Precipitation
          FROM AllYears
          GROUP BY ProvinceCode, ProvinceName
      ),
      MaxProvince AS (
          SELECT TOP 1 'Plus pluvieuse' AS Type, ProvinceCode, ProvinceName, Moyenne_Precipitation
          FROM AvgByProvince
          ORDER BY Moyenne_Precipitation DESC
      ),
      MinProvince AS (
          SELECT TOP 1 'Moins pluvieuse' AS Type, ProvinceCode, ProvinceName, Moyenne_Precipitation
          FROM AvgByProvince
          ORDER BY Moyenne_Precipitation ASC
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
        error: 'Failed to fetch precipitation data',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
