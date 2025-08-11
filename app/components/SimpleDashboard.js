'use client';

export default function SimpleDashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          📊 Tableaux de Bord Environnementaux
        </h2>
        <p className="text-gray-600">
          Visualisation des données environnementales canadiennes - Design Frontend
        </p>
      </div>

      {/* Simple Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
          <span className="text-4xl mb-4 block animate-pulse">🌡️</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Température</h3>
          <p className="text-blue-600 font-bold text-xl">14.8°C</p>
          <p className="text-gray-600 text-sm mt-2">Moyenne nationale</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
          <span className="text-4xl mb-4 block animate-pulse">📊</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Données</h3>
          <p className="text-green-600 font-bold text-xl">15 Tables</p>
          <p className="text-gray-600 text-sm mt-2">Analysées</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
          <span className="text-4xl mb-4 block animate-pulse">🗺️</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Provinces</h3>
          <p className="text-purple-600 font-bold text-xl">10</p>
          <p className="text-gray-600 text-sm mt-2">Couvertes</p>
        </div>
        
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300">
          <span className="text-4xl mb-4 block animate-pulse">📅</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Période</h3>
          <p className="text-orange-600 font-bold text-xl">2019-2024</p>
          <p className="text-gray-600 text-sm mt-2">6 années</p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center">
          <span className="text-4xl mb-4 block">🌍</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Données Environnementales</h3>
          <p className="text-gray-600 text-sm">Analyse complète des indicateurs environnementaux canadiens</p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center">
          <span className="text-4xl mb-4 block">📊</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Visualisations Interactives</h3>
          <p className="text-gray-600 text-sm">Graphiques modernes et tableaux de bord intuitifs</p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center">
          <span className="text-4xl mb-4 block">🔍</span>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Analyses Avancées</h3>
          <p className="text-gray-600 text-sm">Requêtes spécialisées et insights environnementaux</p>
        </div>
      </div>
    </div>
  );
}
