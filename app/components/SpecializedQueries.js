'use client';

import { useState, useEffect } from 'react';

export default function SpecializedQueries() {
  const [provinceData, setProvinceData] = useState([]);
  const [yearData, setYearData] = useState([]);
  const [precipitationYearData, setPrecipitationYearData] = useState([]);
  const [precipitationProvinceData, setPrecipitationProvinceData] = useState([]);
  const [temperatureYearData, setTemperatureYearData] = useState([]);
  const [temperatureProvinceData, setTemperatureProvinceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data from APIs
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        let hasErrors = false;
        
        // Fetch pollution province data
        try {
          const pollutionProvinceResponse = await fetch('/api/pollution');
          const pollutionProvinceResult = await pollutionProvinceResponse.json();
          if (pollutionProvinceResult.success) {
            setProvinceData(pollutionProvinceResult.data);
          } else {
            console.error('Pollution province API failed:', pollutionProvinceResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching pollution province data:', err);
          hasErrors = true;
        }
        
        // Fetch pollution year data
        try {
          const pollutionYearResponse = await fetch('/api/pollution/years');
          const pollutionYearResult = await pollutionYearResponse.json();
          if (pollutionYearResult.success) {
            setYearData(pollutionYearResult.data);
          } else {
            console.error('Pollution year API failed:', pollutionYearResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching pollution year data:', err);
          hasErrors = true;
        }
        
        // Fetch precipitation province data
        try {
          const precipitationProvinceResponse = await fetch('/api/precipitation');
          const precipitationProvinceResult = await precipitationProvinceResponse.json();
          if (precipitationProvinceResult.success) {
            setPrecipitationProvinceData(precipitationProvinceResult.data);
          } else {
            console.error('Precipitation province API failed:', precipitationProvinceResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching precipitation province data:', err);
          hasErrors = true;
        }
        
        // Fetch precipitation year data
        try {
          const precipitationYearResponse = await fetch('/api/precipitation/years');
          const precipitationYearResult = await precipitationYearResponse.json();
          if (precipitationYearResult.success) {
            setPrecipitationYearData(precipitationYearResult.data);
          } else {
            console.error('Precipitation year API failed:', precipitationYearResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching precipitation year data:', err);
          hasErrors = true;
        }
        
        // Fetch temperature province data
        try {
          const temperatureProvinceResponse = await fetch('/api/temperature');
          const temperatureProvinceResult = await temperatureProvinceResponse.json();
          if (temperatureProvinceResult.success) {
            setTemperatureProvinceData(temperatureProvinceResult.data);
          } else {
            console.error('Temperature province API failed:', temperatureProvinceResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching temperature province data:', err);
          hasErrors = true;
        }
        
        // Fetch temperature year data
        try {
          const temperatureYearResponse = await fetch('/api/temperature/years');
          const temperatureYearResult = await temperatureYearResponse.json();
          if (temperatureYearResult.success) {
            setTemperatureYearData(temperatureYearResult.data);
          } else {
            console.error('Temperature year API failed:', temperatureYearResult.error);
            hasErrors = true;
          }
        } catch (err) {
          console.error('Error fetching temperature year data:', err);
          hasErrors = true;
        }
        
        if (hasErrors) {
          setError('Certaines données n\'ont pas pu être chargées. Les données disponibles sont affichées.');
        } else {
          setError(null);
        }
      } catch (err) {
        console.error('Error in fetchAllData:', err);
        setError('Erreur lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-700 p-4 rounded-full">
            <span className="text-4xl text-white">🔍</span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Requêtes SQL Spécialisées
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Résultats des analyses avancées de pollution, précipitations et température par province et par année (2019-2024)
        </p>
      </div>

      {/* Results Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg shadow-lg p-6 border-2 border-green-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center justify-center">
          <span className="text-green-600 mr-3 text-3xl">📊</span>
          Résultats des Analyses (6 Réponses)
        </h3>
        
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des données...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {error && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center mb-6">
                <div className="text-yellow-700 mb-2">⚠️ {error}</div>
                <button 
                  onClick={() => window.location.reload()} 
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                >
                  Réessayer
                </button>
              </div>
            )}
            
            {/* Pollution Province Results */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-4 border-2 border-purple-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-purple-600 mr-3 text-2xl">🏛️</span>
                Analyse Pollution par Province
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {provinceData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus polluée' 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-green-500 bg-green-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus polluée' ? 'text-red-700' : 'text-green-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Province:</span>
                            <p className="text-gray-900">{item.ProvinceName}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Code:</span>
                            <p className="text-gray-900">{item.ProvinceCode}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne CO₂:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus polluée' ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {item.AVG_CO2.toFixed(2)} ppm
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus polluée' ? 'text-red-400' : 'text-green-400'
                      }`}>
                        {item.Type === 'Plus polluée' ? '🏭' : '🌱'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pollution Year Results */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 border-2 border-blue-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-blue-600 mr-3 text-2xl">📅</span>
                Analyse Pollution par Année
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {yearData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus polluée' 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-green-500 bg-green-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus polluée' ? 'text-red-700' : 'text-green-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Année:</span>
                            <p className="text-gray-900">{item.Year}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne CO₂:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus polluée' ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {item.AVG_CO2.toFixed(2)} ppm
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus polluée' ? 'text-red-400' : 'text-green-400'
                      }`}>
                        {item.Type === 'Plus polluée' ? '📈' : '📉'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Precipitation Year Results */}
            <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-lg p-4 border-2 border-cyan-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-cyan-600 mr-3 text-2xl">🌧️</span>
                Analyse Précipitations par Année
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {precipitationYearData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus pluvieuse' 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-orange-500 bg-orange-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus pluvieuse' ? 'text-blue-700' : 'text-orange-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Année:</span>
                            <p className="text-gray-900">{item.Year}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne Précipitations:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus pluvieuse' ? 'text-blue-600' : 'text-orange-600'
                            }`}>
                              {item.Moyenne_Precipitation.toFixed(2)} mm
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus pluvieuse' ? 'text-blue-400' : 'text-orange-400'
                      }`}>
                        {item.Type === 'Plus pluvieuse' ? '🌧️' : '☀️'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Precipitation Province Results */}
            <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg p-4 border-2 border-teal-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-teal-600 mr-3 text-2xl">🏛️</span>
                Analyse Précipitations par Province
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {precipitationProvinceData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus pluvieuse' 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-orange-500 bg-orange-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus pluvieuse' ? 'text-blue-700' : 'text-orange-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Province:</span>
                            <p className="text-gray-900">{item.ProvinceName}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Code:</span>
                            <p className="text-gray-900">{item.ProvinceCode}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne Précipitations:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus pluvieuse' ? 'text-blue-600' : 'text-orange-600'
                            }`}>
                              {item.Moyenne_Precipitation.toFixed(2)} mm
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus pluvieuse' ? 'text-blue-400' : 'text-orange-400'
                      }`}>
                        {item.Type === 'Plus pluvieuse' ? '🌧️' : '☀️'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Temperature Year Results */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-red-600 mr-3 text-2xl">🌡️</span>
                Analyse Température par Année
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {temperatureYearData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus chaude' 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-blue-500 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus chaude' ? 'text-red-700' : 'text-blue-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Année:</span>
                            <p className="text-gray-900">{item.Year}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne Température:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus chaude' ? 'text-red-600' : 'text-blue-600'
                            }`}>
                              {item.Moyenne_Temperature.toFixed(1)} °C
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus chaude' ? 'text-red-400' : 'text-blue-400'
                      }`}>
                        {item.Type === 'Plus chaude' ? '🔥' : '❄️'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Temperature Province Results */}
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-lg p-4 border-2 border-orange-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center">
                <span className="text-orange-600 mr-3 text-2xl">🏛️</span>
                Analyse Température par Province
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {temperatureProvinceData.map((item, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 p-6 rounded-r-lg ${
                      item.Type === 'Plus chaude' 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-blue-500 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className={`text-lg font-bold mb-2 ${
                          item.Type === 'Plus chaude' ? 'text-red-700' : 'text-blue-700'
                        }`}>
                          {item.Type}
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-semibold text-gray-700">Province:</span>
                            <p className="text-gray-900">{item.ProvinceName}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Code:</span>
                            <p className="text-gray-900">{item.ProvinceCode}</p>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-700">Moyenne Température:</span>
                            <p className={`font-bold ${
                              item.Type === 'Plus chaude' ? 'text-red-600' : 'text-blue-600'
                            }`}>
                              {item.Moyenne_Temperature.toFixed(1)} °C
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className={`text-3xl ${
                        item.Type === 'Plus chaude' ? 'text-red-400' : 'text-blue-400'
                      }`}>
                        {item.Type === 'Plus chaude' ? '🔥' : '❄️'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Analysis Summary */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-purple-600 mr-2">📈</span>
          Résumé de l'Analyse
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Méthodologie</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Données collectées sur 6 années (2019-2024)</li>
              <li>• Moyenne calculée par province</li>
              <li>• Analyse comparative nationale</li>
              <li>• Gestion des égalités avec WITH TIES</li>
              <li>• Analyse pollution, précipitations et température</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Insights</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Identification des zones critiques</li>
              <li>• Benchmarking provincial</li>
              <li>• Tendances temporelles</li>
              <li>• Base pour les politiques environnementales</li>
              <li>• Corrélation climat-pollution-température</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
