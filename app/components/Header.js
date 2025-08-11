'use client';

import { useState, useEffect } from 'react';
import Logo from './Logo';

const tabs = [
  { id: 'dashboard', label: 'Tableaux de Bord', icon: '📊', description: 'Vue d\'ensemble des données' },
  { id: 'queries', label: 'Requêtes Spécialisées', icon: '🔍', description: 'Analyses avancées' },
  { id: 'team', label: 'Équipe', icon: '👥', description: 'Notre équipe' },
];

export default function Header({ activeTab, onTabChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-xl border-b border-gray-200/50' 
        : 'bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 shadow-lg'
    }`}>
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 via-blue-400/10 to-purple-400/10 animate-pulse"></div>
      
      <div className="relative px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative">
                  <Logo size="normal" />
                </div>
              </div>
            </div>
            
            {/* Brand subtitle */}
            <div className="ml-4 hidden md:block">
              <div className="text-xs text-gray-500 font-medium tracking-wider uppercase">
                Plateforme d'Analyse Environnementale
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const isHovered = hoveredTab === tab.id;
              
              return (
                <div key={tab.id} className="relative">
                  <button
                    onClick={() => onTabChange(tab.id)}
                    onMouseEnter={() => setHoveredTab(tab.id)}
                    onMouseLeave={() => setHoveredTab(null)}
                    className={`relative inline-flex items-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-700 hover:text-gray-900 hover:bg-white/80'
                    }`}
                  >
                    {/* Active tab indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl animate-pulse"></div>
                    )}
                    
                    {/* Hover effect */}
                    {isHovered && !isActive && (
                      <div className="absolute inset-0 bg-white/50 rounded-xl blur-sm"></div>
                    )}
                    
                    <div className="relative flex items-center">
                      <span className="text-xl mr-3 transition-transform duration-200 group-hover:scale-110">
                        {tab.icon}
                      </span>
                      <span className="font-medium">{tab.label}</span>
                    </div>
                  </button>
                  
                  {/* Tooltip */}
                  {isHovered && (
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-gray-900/95 backdrop-blur-sm text-white text-xs rounded-lg animate-slide-in-from-top z-50 shadow-xl border border-gray-700/50">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{tab.icon}</span>
                        <span className="font-medium">{tab.description}</span>
                      </div>
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-gray-900/95"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right side elements */}
          <div className="flex items-center space-x-4">
            {/* Status indicator */}
            <div className="hidden md:flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-500 font-medium">En ligne</span>
            </div>
            
            {/* Quick actions */}
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white/50 rounded-lg transition-all duration-200">
                <span className="text-lg">🔔</span>
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-white/50 rounded-lg transition-all duration-200">
                <span className="text-lg">⚙️</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom border */}
      <div className="h-1 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600"></div>
    </nav>
  );
}
