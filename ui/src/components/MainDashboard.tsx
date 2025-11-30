import { Bell, Download, User, Shield, Activity } from 'lucide-react';
import { AlertCard } from './AlertCard';
import { EvidenceSummary } from './EvidenceSummary';
import { ForensicTimeline } from './ForensicTimeline';
import { ArtefactTabs } from './ArtefactTabs';
import { CorrelationGraph } from './CorrelationGraph';

interface MainDashboardProps {
  onEventClick: (event: any) => void;
  onOpenEvidenceModal: () => void;
}

export function MainDashboard({ onEventClick, onOpenEvidenceModal }: MainDashboardProps) {
  return (
    <div className="min-h-screen">
      {/* Header Bar */}
      <header className="bg-[#0f1419] border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-500" />
            <div>
              <h1 className="text-xl tracking-tight text-white">DFR-BUST Analyst Console</h1>
              <p className="text-sm text-gray-400">Forensic Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5 text-gray-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <Download className="w-5 h-5 text-gray-300" />
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <User className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Top Row - Alert Card and Evidence Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertCard />
          <EvidenceSummary />
        </div>

        {/* Timeline */}
        <ForensicTimeline onEventClick={onEventClick} />

        {/* Bottom Row - Artefact Tabs and Correlation Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ArtefactTabs onEventClick={onEventClick} />
          </div>
          <CorrelationGraph />
        </div>

        {/* Evidence Bundle Button */}
        <div className="flex justify-center">
          <button
            onClick={onOpenEvidenceModal}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
          >
            <Shield className="w-5 h-5" />
            Preserve Evidence Bundle (EAP)
          </button>
        </div>
      </main>
    </div>
  );
}
