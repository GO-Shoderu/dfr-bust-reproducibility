import { useState } from 'react';
import { MainDashboard } from './components/MainDashboard';
import { EventDrilldown } from './components/EventDrilldown';
import { EvidenceModal } from './components/EvidenceModal';

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'drilldown'>('dashboard');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showEvidenceModal, setShowEvidenceModal] = useState(false);

  const handleEventClick = (event: any) => {
    setSelectedEvent(event);
    setCurrentView('drilldown');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-gray-100">
      {currentView === 'dashboard' && (
        <MainDashboard
          onEventClick={handleEventClick}
          onOpenEvidenceModal={() => setShowEvidenceModal(true)}
        />
      )}
      
      {currentView === 'drilldown' && (
        <EventDrilldown
          event={selectedEvent}
          onBack={handleBackToDashboard}
        />
      )}

      {showEvidenceModal && (
        <EvidenceModal onClose={() => setShowEvidenceModal(false)} />
      )}
    </div>
  );
}
