'use client';

import { useState } from 'react';
import Logo from './Logo';
// Using emoji icons instead of lucide-react for simplicity

const tabs = [
  { id: 'temperature', label: 'Température', icon: '🌡️', highlight: true },
  { id: 'pollution', label: 'Pollution', icon: '🏭', highlight: true },
  { id: 'precipitation', label: 'Précipitation', icon: '🌧️', highlight: true },
  { id: 'dashboard', label: 'Tableaux de Bord', icon: '📊' },
  { id: 'queries', label: 'Requêtes Spécialisées', icon: '🔍' },
  { id: 'team', label: 'Équipe', icon: '👥' },
];

export default function TabNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="glass shadow-xl border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Logo size="normal" />
            </div>
          </div>
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const isHighlighted = tab.highlight;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex items-center px-3 pt-1 border-b-2 text-sm font-medium transition-all duration-200 relative ${
                    isActive
                      ? isHighlighted 
                        ? 'border-orange-500 text-orange-600 bg-orange-50'
                        : 'border-blue-500 text-blue-600'
                      : isHighlighted
                        ? 'border-transparent text-orange-600 hover:text-orange-700 hover:border-orange-300 bg-gradient-to-r from-orange-50 to-yellow-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {isHighlighted && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
                  )}
                  <span className={`text-lg mr-2 ${isHighlighted ? 'animate-bounce' : ''}`}>{tab.icon}</span>
                  <span className={isHighlighted ? 'font-semibold' : ''}>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

