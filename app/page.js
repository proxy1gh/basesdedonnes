'use client';

import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SimpleDashboard from './components/SimpleDashboard';
import SpecializedQueries from './components/SpecializedQueries';
import TeamPage from './components/TeamPage';
import TemperaturePage from './components/TemperaturePage';
import PollutionPage from './components/PollutionPage';
import PrecipitationPage from './components/PrecipitationPage';
import HydrationErrorBoundary from './components/HydrationErrorBoundary';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'temperature':
        return <TemperaturePage />;
      case 'pollution':
        return <PollutionPage />;
      case 'precipitation':
        return <PrecipitationPage />;
      case 'dashboard':
        return <SimpleDashboard />;
      case 'queries':
        return <SpecializedQueries />;
      case 'team':
        return <TeamPage />;
      default:
        return <TemperaturePage />;
    }
  };

  return (
    <HydrationErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        {/* Main Content */}
        <div className="ml-80 pt-16">
          <main className="min-h-screen p-8">
            <div className="animate-fadeInUp">
              {renderActiveTab()}
            </div>
          </main>
        </div>
      </div>
    </HydrationErrorBoundary>
  );
}
