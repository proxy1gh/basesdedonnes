// Configuration des bases de données Azure SQL avec variables d'environnement
const pollutionConfig = {
  user: process.env.POLLUTION_DB_USER || 'sqladmin',
  password: process.env.POLLUTION_DB_PASSWORD || 'SchoolProject1',
  server: process.env.POLLUTION_DB_SERVER || 'canadastats.database.windows.net',
  database: process.env.POLLUTION_DB_NAME || 'PollutionDb',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

const precipitationConfig = {
  user: process.env.PRECIPITATION_DB_USER || 'sqladmin',
  password: process.env.PRECIPITATION_DB_PASSWORD || 'SchoolProject1',
  server: process.env.PRECIPITATION_DB_SERVER || 'canadastats.database.windows.net',
  database: process.env.PRECIPITATION_DB_NAME || 'PrecipitationDB',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

const temperatureConfig = {
  user: process.env.TEMPERATURE_DB_USER || 'sqladmin',
  password: process.env.TEMPERATURE_DB_PASSWORD || 'SchoolProject1',
  server: process.env.TEMPERATURE_DB_SERVER || 'canadastats.database.windows.net',
  database: process.env.TEMPERATURE_DB_NAME || 'TemperatureDB',
  options: {
    encrypt: true,
    trustServerCertificate: false,
    enableArithAbort: true
  }
};

module.exports = {
  pollutionConfig,
  precipitationConfig,
  temperatureConfig
};
