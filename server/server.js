const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration Azure SQL Database - PollutionDb
const pollutionConfig = {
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

// Configuration Azure SQL Database - PrecipitationDB
const precipitationConfig = {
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

// Configuration Azure SQL Database - TemperatureDB
const temperatureConfig = {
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

// Fonction pour exécuter les requêtes SQL sur PollutionDb
async function executePollutionQuery(query) {
  try {
    console.log('🔄 Tentative de connexion à PollutionDb...');
    await sql.connect(pollutionConfig);
    console.log('✅ Connexion PollutionDb réussie!');
    const result = await sql.query(query);
    return result.recordset;
  } catch (err) {
    console.error('❌ Erreur SQL PollutionDb:', err);
    console.error('🔧 Code d\'erreur:', err.code);
    console.error('📝 Message:', err.message);
    throw err;
  } finally {
    await sql.close();
  }
}

// Fonction pour exécuter les requêtes SQL sur PrecipitationDB
async function executePrecipitationQuery(query) {
  try {
    console.log('🔄 Tentative de connexion à PrecipitationDB...');
    await sql.connect(precipitationConfig);
    console.log('✅ Connexion PrecipitationDB réussie!');
    const result = await sql.query(query);
    return result.recordset;
  } catch (err) {
    console.error('❌ Erreur SQL PrecipitationDB:', err);
    console.error('🔧 Code d\'erreur:', err.code);
    console.error('📝 Message:', err.message);
    throw err;
  } finally {
    await sql.close();
  }
}

// Fonction pour exécuter les requêtes SQL sur TemperatureDB
async function executeTemperatureQuery(query) {
  try {
    console.log('🔄 Tentative de connexion à TemperatureDB...');
    await sql.connect(temperatureConfig);
    console.log('✅ Connexion TemperatureDB réussie!');
    const result = await sql.query(query);
    return result.recordset;
  } catch (err) {
    console.error('❌ Erreur SQL TemperatureDB:', err);
    console.error('🔧 Code d\'erreur:', err.code);
    console.error('📝 Message:', err.message);
    throw err;
  } finally {
    await sql.close();
  }
}

// Route pour l'année la plus polluée
app.get('/pollution/max', async (req, res) => {
  try {
    const query = `
      SELECT TOP 1 Year, AVG_CO2
      FROM (
          SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
          UNION ALL
          SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
          UNION ALL
          SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
          UNION ALL
          SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
          UNION ALL
          SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
          UNION ALL
          SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
      ) AS YearsData
      ORDER BY AVG_CO2 DESC;
    `;

    const result = await executePollutionQuery(query);
    res.json(result[0]);

  } catch (err) {
    console.error('Erreur API /pollution/max:', err);
    res.status(500).json({ 
      error: 'Erreur lors de la requête SQL',
      details: err.message 
    });
  }
});

// Route pour l'année la moins polluée
app.get('/pollution/min', async (req, res) => {
  try {
    const query = `
      SELECT TOP 1 Year, AVG_CO2
      FROM (
          SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
          UNION ALL
          SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
          UNION ALL
          SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
          UNION ALL
          SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
          UNION ALL
          SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
          UNION ALL
          SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
      ) AS YearsData
      ORDER BY AVG_CO2 ASC;
    `;

    const result = await executePollutionQuery(query);
    res.json(result[0]);

  } catch (err) {
    console.error('Erreur API /pollution/min:', err);
    res.status(500).json({ 
      error: 'Erreur lors de la requête SQL',
      details: err.message 
    });
  }
});

// Route pour la moyenne générale
app.get('/pollution/average', async (req, res) => {
  try {
    const query = `
      SELECT AVG(AVG_CO2) as average
      FROM (
          SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
          UNION ALL
          SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
          UNION ALL
          SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
          UNION ALL
          SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
          UNION ALL
          SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
          UNION ALL
          SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
      ) AS YearsData;
    `;

    const result = await executePollutionQuery(query);
    res.json({ average: result[0].average });

  } catch (err) {
    console.error('Erreur API /pollution/average:', err);
    res.status(500).json({ 
      error: 'Erreur lors de la requête SQL',
      details: err.message 
    });
  }
});

// Route pour toutes les statistiques en une fois
app.get('/pollution/stats', async (req, res) => {
  try {
    const query = `
      SELECT 
        MAX(AVG_CO2) as maxCO2,
        MIN(AVG_CO2) as minCO2,
        AVG(AVG_CO2) as avgCO2,
        (SELECT TOP 1 Year FROM (
            SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
            UNION ALL
            SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
            UNION ALL
            SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
            UNION ALL
            SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
            UNION ALL
            SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
            UNION ALL
            SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
        ) AS YearsData WHERE AVG_CO2 = MAX(AVG_CO2)) as maxYear,
        (SELECT TOP 1 Year FROM (
            SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
            UNION ALL
            SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
            UNION ALL
            SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
            UNION ALL
            SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
            UNION ALL
            SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
            UNION ALL
            SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
        ) AS YearsData WHERE AVG_CO2 = MIN(AVG_CO2)) as minYear
      FROM (
          SELECT '2019' AS Year, AVG(AverageCO2) AS AVG_CO2 FROM Pollution_2019
          UNION ALL
          SELECT '2020', AVG(AverageCO2) FROM Pollution_2020
          UNION ALL
          SELECT '2021', AVG(AverageCO2) FROM Pollution_2021
          UNION ALL
          SELECT '2022', AVG(AverageCO2) FROM Pollution_2022
          UNION ALL
          SELECT '2023', AVG(AverageCO2) FROM Pollution_2023
          UNION ALL
          SELECT '2024', AVG(AverageCO2) FROM Pollution_2024
      ) AS YearsData;
    `;

    const result = await executePollutionQuery(query);
    res.json({
      mostPollutedYear: result[0].maxYear,
      mostPollutedCO2: result[0].maxCO2,
      leastPollutedYear: result[0].minYear,
      leastPollutedCO2: result[0].minCO2,
      averageCO2: result[0].avgCO2
    });

  } catch (err) {
    console.error('Erreur API /pollution/stats:', err);
    res.status(500).json({ 
      error: 'Erreur lors de la requête SQL',
      details: err.message 
    });
  }
});

// Route de test
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Pollution Server is running' });
});

// Route de test de connexion SQL pour PollutionDb
app.get('/test-pollution-db', async (req, res) => {
  try {
    const result = await executePollutionQuery('SELECT @@VERSION as version');
    res.json({ 
      status: 'OK', 
      message: 'Connexion PollutionDb réussie!',
      version: result[0].version 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: 'Erreur de connexion PollutionDb',
      error: err.message,
      code: err.code
    });
  }
});

// Route de test de connexion SQL pour PrecipitationDB
app.get('/test-precipitation-db', async (req, res) => {
  try {
    const result = await executePrecipitationQuery('SELECT @@VERSION as version');
    res.json({ 
      status: 'OK', 
      message: 'Connexion PrecipitationDB réussie!',
      version: result[0].version 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: 'Erreur de connexion PrecipitationDB',
      error: err.message,
      code: err.code
    });
  }
});

// Route de test de connexion SQL pour TemperatureDB
app.get('/test-temperature-db', async (req, res) => {
  try {
    const result = await executeTemperatureQuery('SELECT @@VERSION as version');
    res.json({ 
      status: 'OK', 
      message: 'Connexion TemperatureDB réussie!',
      version: result[0].version 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: 'Erreur de connexion TemperatureDB',
      error: err.message,
      code: err.code
    });
  }
});

// Route de test générale pour toutes les bases de données
app.get('/test-all-dbs', async (req, res) => {
  const results = {};
  
  try {
    // Test PollutionDb
    const pollutionResult = await executePollutionQuery('SELECT @@VERSION as version');
    results.pollution = {
      status: 'OK',
      message: 'Connexion PollutionDb réussie!',
      version: pollutionResult[0].version
    };
  } catch (err) {
    results.pollution = {
      status: 'ERROR',
      message: 'Erreur de connexion PollutionDb',
      error: err.message,
      code: err.code
    };
  }

  try {
    // Test PrecipitationDB
    const precipitationResult = await executePrecipitationQuery('SELECT @@VERSION as version');
    results.precipitation = {
      status: 'OK',
      message: 'Connexion PrecipitationDB réussie!',
      version: precipitationResult[0].version
    };
  } catch (err) {
    results.precipitation = {
      status: 'ERROR',
      message: 'Erreur de connexion PrecipitationDB',
      error: err.message,
      code: err.code
    };
  }

  try {
    // Test TemperatureDB
    const temperatureResult = await executeTemperatureQuery('SELECT @@VERSION as version');
    results.temperature = {
      status: 'OK',
      message: 'Connexion TemperatureDB réussie!',
      version: temperatureResult[0].version
    };
  } catch (err) {
    results.temperature = {
      status: 'ERROR',
      message: 'Erreur de connexion TemperatureDB',
      error: err.message,
      code: err.code
    };
  }

  res.json(results);
});

// Routes de base pour PrecipitationDB
app.get('/precipitation/test', async (req, res) => {
  try {
    const result = await executePrecipitationQuery('SELECT TOP 1 * FROM INFORMATION_SCHEMA.TABLES');
    res.json({ 
      status: 'OK', 
      message: 'Connexion PrecipitationDB réussie!',
      tables: result 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: 'Erreur de connexion PrecipitationDB',
      error: err.message 
    });
  }
});

// Routes de base pour TemperatureDB
app.get('/temperature/test', async (req, res) => {
  try {
    const result = await executeTemperatureQuery('SELECT TOP 1 * FROM INFORMATION_SCHEMA.TABLES');
    res.json({ 
      status: 'OK', 
      message: 'Connexion TemperatureDB réussie!',
      tables: result 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'ERROR', 
      message: 'Erreur de connexion TemperatureDB',
      error: err.message 
    });
  }
});

app.listen(port, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${port}`);
  console.log(`📊 Endpoints disponibles:`);
  console.log(`   - GET /health - Test de santé`);
  console.log(`   - GET /test-all-dbs - Test toutes les bases de données`);
  console.log(`   - GET /test-pollution-db - Test PollutionDb`);
  console.log(`   - GET /test-precipitation-db - Test PrecipitationDB`);
  console.log(`   - GET /test-temperature-db - Test TemperatureDB`);
  console.log(`   - GET /pollution/max - Année la plus polluée`);
  console.log(`   - GET /pollution/min - Année la moins polluée`);
  console.log(`   - GET /pollution/average - Moyenne générale`);
  console.log(`   - GET /pollution/stats - Toutes les statistiques`);
  console.log(`   - GET /precipitation/test - Test PrecipitationDB`);
  console.log(`   - GET /temperature/test - Test TemperatureDB`);
});
