'use client';

import { useState } from 'react';
import TableauViz from './TableauViz';

export default function TemperaturePage() {
  const [selectedYear, setSelectedYear] = useState('2019');

  const tableauVizData = {
    '2019': {
      id: 'viz1754841179000',
      path: 'shared/5M3D9QW84',
      title: 'Temperature 2019'
    },
    '2020': {
      id: 'viz1754847463909',
      path: 'Temperature2020v2_0/Sheet8',
      title: 'Temperature 2020'
    },
    '2021': {
      id: 'viz1754841206809',
      path: 'Temp3_17548410713110/Sheet3',
      title: 'Temperature 2021'
    },
    '2022': {
      id: 'viz1754841213687',
      path: 'Temp4_17548410908220/Sheet4',
      title: 'Temperature 2022'
    },
    '2023': {
      id: 'viz1754841230451',
      path: 'Temp5/Sheet5',
      title: 'Temperature 2023'
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4 rounded-full">
            <span className="text-4xl text-white">🌡️</span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Analyse des Températures
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Visualisations interactives des températures au Canada par année.
        </p>
      </div>

      {/* Tableau Visualizations */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <span className="text-2xl mr-3">📊</span>
            <h3 className="text-lg font-semibold text-gray-900">Visualisations Tableau - Température par Année</h3>
          </div>
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Année:</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              <option value="2019">2019</option>
              <option value="2020">2020</option>
              <option value="2021">2021</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
            </select>
          </div>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-4">
          <TableauViz vizData={tableauVizData[selectedYear]} />
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Visualisation interactive des températures au Canada - Année {selectedYear}
          </p>
          <a 
            href={`https://public.tableau.com/app/profile/kousseila.iggui/viz/${tableauVizData[selectedYear].path}?publish=yes`}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center mt-2 px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
          >
            <span className="mr-2">🔗</span>
            Ouvrir dans Tableau Public
          </a>
        </div>
      </div>
    </div>
  );
}
