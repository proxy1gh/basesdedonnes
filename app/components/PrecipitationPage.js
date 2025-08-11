'use client';

import { useState } from 'react';
import TableauViz from './TableauViz';

export default function PrecipitationPage() {
  const [selectedYear, setSelectedYear] = useState('2019');

  const tableauVizData = {
    '2019': {
      id: 'viz1754862292219',
      path: 'preci19/Sheet1',
      title: 'Precipitation'
    },
    '2020': {
      id: 'viz1754862292219',
      path: 'preci19/Sheet1',
      title: 'Precipitation'
    },
    '2021': {
      id: 'viz1754862404123',
      path: 'preci21/Sheet3',
      title: 'Precipitation 2021'
    },
    '2022': {
      id: 'viz1754845634694',
      path: 'pre2_17548454983880/Sheet2',
      title: 'Precipitation 2022'
    },
         '2023': {
       id: 'viz1754862460758',
       path: 'preci23/Sheet5',
       title: 'Precipitation 2023'
     }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-full">
            <span className="text-4xl text-white">🌧️</span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Analyse des Précipitations
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Visualisations interactives des précipitations au Canada par année.
        </p>
      </div>

      {/* Tableau Visualizations */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <span className="text-2xl mr-3">📊</span>
            <h3 className="text-lg font-semibold text-gray-900">Visualisations Tableau - Précipitations par Année</h3>
          </div>
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Année:</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
            Visualisation interactive des précipitations au Canada - Année {selectedYear}
          </p>
          <a 
            href={`https://public.tableau.com/app/profile/kousseila.iggui/viz/${tableauVizData[selectedYear].path}?publish=yes`}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center mt-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">🔗</span>
            Ouvrir dans Tableau Public
          </a>
        </div>
      </div>
    </div>
  );
}
