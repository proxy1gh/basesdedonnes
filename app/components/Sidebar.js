'use client';

import { useState } from 'react';

const mainTabs = [
  { 
    id: 'temperature', 
    label: 'Température', 
    icon: '🌡️', 
    description: 'Analyse climatique',
    gradient: 'from-red-500 to-orange-500',
    bgGradient: 'from-red-50 to-orange-50',
    borderColor: 'border-red-200',
    shadowColor: 'shadow-red-500/25',
    stats: '24.5°C moy.'
  },
  { 
    id: 'pollution', 
    label: 'Pollution', 
    icon: '🏭', 
    description: 'Qualité de l\'air',
    gradient: 'from-orange-500 to-yellow-500',
    bgGradient: 'from-orange-50 to-yellow-50',
    borderColor: 'border-orange-200',
    shadowColor: 'shadow-orange-500/25',
    stats: 'AQI: 45'
  },
  { 
    id: 'precipitation', 
    label: 'Précipitation', 
    icon: '🌧️', 
    description: 'Cycle de l\'eau',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    borderColor: 'border-blue-200',
    shadowColor: 'shadow-blue-500/25',
    stats: '2.3mm/h'
  },
];

export default function Sidebar({ activeTab, onTabChange }) {
  const [hoveredTab, setHoveredTab] = useState(null);

  return (
    <div className="sidebar w-80 h-screen fixed left-0 top-16 overflow-y-auto z-40 bg-gradient-to-b from-white via-gray-50/50 to-white">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 via-blue-400/20 to-purple-400/20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)] bg-[length:20px_20px]"></div>
      </div>

      <div className="relative">
        {/* Header with gradient */}
        <div className="relative p-6 border-b border-gray-200/50 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 via-blue-400/10 to-purple-400/10"></div>
          <div className="relative">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center mr-3 shadow-lg">
                <span className="text-white text-sm font-bold">🌍</span>
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Analyses Environnementales
              </h2>
            </div>
            <p className="text-sm text-gray-600 mt-1 flex items-center">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Données climatiques du Canada
            </p>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Analyses Principales
            </h3>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
          
          <div className="space-y-4">
            {mainTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const isHovered = hoveredTab === tab.id;
              
              return (
                <div key={tab.id} className="relative group">
                  {/* Glow effect for active tab */}
                  {isActive && (
                    <div className={`absolute -inset-1 bg-gradient-to-r ${tab.gradient} rounded-xl blur opacity-25 animate-pulse`}></div>
                  )}
                  
                  <button
                    onClick={() => onTabChange(tab.id)}
                    onMouseEnter={() => setHoveredTab(tab.id)}
                    onMouseLeave={() => setHoveredTab(null)}
                    className={`relative w-full text-left p-4 rounded-xl transition-all duration-300 transform ${
                      isActive
                        ? `bg-gradient-to-r ${tab.bgGradient} border-2 ${tab.borderColor} shadow-lg ${tab.shadowColor} scale-105`
                        : 'bg-white/80 border border-gray-200/50 hover:bg-white hover:border-gray-300 hover:scale-102 hover:shadow-md'
                    } backdrop-blur-sm`}
                  >
                    {/* Hover overlay */}
                    {isHovered && !isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-white/50 to-transparent rounded-xl"></div>
                    )}
                    
                    <div className="relative flex items-start">
                      <div className={`relative mr-4 flex-shrink-0 ${
                        isActive ? 'animate-float' : 'group-hover:animate-float'
                      }`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                          isActive 
                            ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg`
                            : 'bg-gray-100 group-hover:bg-gray-200'
                        } transition-all duration-300`}>
                          {tab.icon}
                        </div>
                        {/* Pulse ring for active tab */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-xl border-2 border-current animate-ping opacity-20"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-bold text-base ${
                            isActive ? 'text-gray-800' : 'text-gray-700 group-hover:text-gray-900'
                          }`}>
                            {tab.label}
                          </h4>
                          {isActive && (
                            <span className="text-xs font-medium px-2 py-1 bg-white/80 rounded-full text-gray-600">
                              {tab.stats}
                            </span>
                          )}
                        </div>
                        <p className={`text-sm ${
                          isActive ? 'text-gray-600' : 'text-gray-500 group-hover:text-gray-600'
                        }`}>
                          {tab.description}
                        </p>
                        
                        {/* Progress bar for active tab */}
                        {isActive && (
                          <div className="mt-3">
                            <div className="w-full bg-gray-200 rounded-full h-1">
                              <div className={`h-1 bg-gradient-to-r ${tab.gradient} rounded-full animate-pulse`} style={{width: '75%'}}></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced info card */}
        <div className="px-6 pb-6">
          <div className="relative overflow-hidden rounded-xl p-4 border border-emerald-200/50 bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-full -translate-y-10 translate-x-10"></div>
            <div className="relative">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white text-sm">🌱</span>
                </div>
                <h4 className="font-bold text-emerald-800">Données Environnementales</h4>
              </div>
              <p className="text-sm text-emerald-700 leading-relaxed">
                Explorez les trois dimensions clés de notre environnement canadien avec des analyses en temps réel
              </p>
              <div className="mt-3 flex items-center text-xs text-emerald-600">
                <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                Données mises à jour en temps réel
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced footer */}
        <div className="px-6 py-4 border-t border-gray-200/50 mt-auto bg-gradient-to-r from-gray-50/50 to-white/50">
          <div className="text-xs text-gray-500 space-y-1">
            <div className="flex items-center justify-between">
              <p className="font-semibold">Projet Base de Données</p>
              <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                v2.0
              </span>
            </div>
            <p>Données Environnementales</p>
            <div className="flex items-center mt-2">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              <p>© 2024 EcoPulse Insight</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
