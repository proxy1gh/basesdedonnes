'use client';

import { useState } from 'react';
import TableauViz from './TableauViz';

export default function PollutionPage() {
  const [selectedYear, setSelectedYear] = useState('2019');

  const tableauVizData = {
    '2019': {
      id: 'viz1754801894239',
      path: 'Book1_17547847825970/Sheet1',
      title: 'Pollutiondb 2019'
    },
    '2020': {
      id: 'viz1754801910216',
      path: 'Book2_17547853881030/Sheet2',
      title: 'Pollution2020'
    },
    '2021': {
      id: 'viz1754801921393',
      path: 'Book3_17547855204410/Sheet3',
      title: 'Pollution2021'
    },
    '2022': {
      id: 'viz1754801930091',
      path: 'Book4_17547856589910/Sheet4',
      title: 'Pollution2022'
    },
    '2023': {
      id: 'viz1754801939163',
      path: 'Book5_17547858303090/Sheet5',
      title: 'Pollution2023'
    }
  };



  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-gradient-to-r from-gray-500 to-gray-700 p-4 rounded-full">
            <span className="text-4xl text-white">🌫️</span>
          </div>
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Analyse de la Pollution
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Visualisations interactives de la pollution au Canada par année.
        </p>
      </div>



      {/* Tableau Visualizations */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <span className="text-2xl mr-3">📊</span>
            <h3 className="text-lg font-semibold text-gray-900">Visualisations Tableau - Pollution par Année</h3>
          </div>
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Année:</label>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-gray-500 focus:border-gray-500"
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
            Visualisation interactive de la pollution au Canada - Année {selectedYear}
          </p>
          <a 
            href={`https://public.tableau.com/app/profile/kousseila.iggui/viz/${tableauVizData[selectedYear].path}?publish=yes`}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center mt-2 px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
          >
            <span className="mr-2">🔗</span>
            Ouvrir dans Tableau Public
          </a>
        </div>
      </div>
    </div>
  );
}
