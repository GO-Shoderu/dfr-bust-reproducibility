import { ArrowLeft, Clock, AlertTriangle } from 'lucide-react';
import { AnomalyGauge } from './AnomalyGauge';

interface EventDrilldownProps {
  event: any;
  onBack: () => void;
}

const correlatedEvents = [
  { time: '02:51:33', event: 'Directory Access', correlation: 'HIGH', details: 'User accessed /projects/classified/ immediately after login' },
  { time: '02:52:18', event: 'File Read', correlation: 'HIGH', details: 'Read quantum_processor_v2.pdf (4.2MB) - marked as confidential' },
  { time: '02:55:08', event: 'USB Insert', correlation: 'CRITICAL', details: 'SanDisk device mounted 8 minutes after file access' },
  { time: '02:58:44', event: 'Archive Created', correlation: 'CRITICAL', details: 'Created 142MB archive containing 47 files from classified directory' },
  { time: '03:12:44', event: 'External Upload', correlation: 'CRITICAL', details: 'Archive uploaded to transfer-now.io via HTTPS POST' }
];

const eventMetadata = {
  eventId: 'EVT-2024-11-27-8832',
  severity: 'CRITICAL',
  affectedAssets: '47 files, 1 USB device, 1 external endpoint',
  riskScore: 95,
  mitreAttack: 'T1048.003 - Exfiltration Over Unencrypted/Obfuscated Non-C2 Protocol',
  detectionEngine: 'Isolation Forest v3.2 + DLP Rule Engine',
  analystNotes: 'Pattern matches known insider threat behavior. USB usage combined with after-hours access and large file transfer to unknown domain.',
  recommendedActions: [
    'Immediately disable user account ACM2278',
    'Quarantine workstation WS-5832',
    'Contact legal team for evidence preservation',
    'Review all file access for past 30 days',
    'Interview user and direct supervisor'
  ]
};

export function EventDrilldown({ event, onBack }: EventDrilldownProps) {
  const getCorrelationColor = (level: string) => {
    switch (level) {
      case 'CRITICAL': return 'text-red-400 bg-red-500/20';
      case 'HIGH': return 'text-orange-400 bg-orange-500/20';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-[#0f1419] border-b border-gray-800 px-6 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-red-500" />
          <div>
            <h1 className="text-xl text-white">Event Drilldown - Detailed Analysis</h1>
            <p className="text-sm text-gray-400">Investigation ID: {eventMetadata.eventId}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Side - Anomaly Score & Metadata */}
          <div className="lg:col-span-2 space-y-6">
            {/* Anomaly Score */}
            <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
              <h2 className="text-lg text-white mb-4">Anomaly Score Analysis</h2>
              <div className="flex items-center gap-8">
                <AnomalyGauge score={87} threshold={75} size={160} />
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Risk Score</div>
                    <div className="text-2xl text-red-400">{eventMetadata.riskScore}/100</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Severity Level</div>
                    <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded">
                      {eventMetadata.severity}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">MITRE ATT&CK</div>
                    <div className="text-sm text-white">{eventMetadata.mitreAttack}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Correlated Timeline */}
            <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
              <h2 className="text-lg text-white mb-4">Correlated Event Timeline</h2>
              <div className="space-y-3">
                {correlatedEvents.map((evt, index) => (
                  <div key={index} className="flex items-start gap-4 p-3 bg-gray-900/50 rounded border border-gray-800 hover:border-gray-700 transition-colors">
                    <div className="flex items-center gap-3 flex-1">
                      <Clock className="w-4 h-4 text-gray-500 shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white">{evt.event}</span>
                          <span className={`text-xs px-2 py-0.5 rounded ${getCorrelationColor(evt.correlation)}`}>
                            {evt.correlation}
                          </span>
                        </div>
                        <div className="text-xs text-gray-400">{evt.time} - {evt.details}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analyst Notes */}
            <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
              <h2 className="text-lg text-white mb-4">Analyst Notes</h2>
              <p className="text-gray-300 mb-4">{eventMetadata.analystNotes}</p>
              <div className="space-y-2">
                <h3 className="text-white">Recommended Actions:</h3>
                <ul className="space-y-2">
                  {eventMetadata.recommendedActions.map((action, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side - Event Metadata */}
          <div className="space-y-6">
            <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
              <h2 className="text-lg text-white mb-4">Event Metadata</h2>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Event ID</div>
                  <div className="text-white">{eventMetadata.eventId}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Detection Engine</div>
                  <div className="text-white">{eventMetadata.detectionEngine}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Affected Assets</div>
                  <div className="text-white">{eventMetadata.affectedAssets}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">User</div>
                  <div className="text-white">ACM2278</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Department</div>
                  <div className="text-white">Sales – Cloud Services</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Workstation</div>
                  <div className="text-white">WS-5832</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Detection Time</div>
                  <div className="text-white">2024-11-27 14:32:18 UTC</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-950/40 to-blue-900/20 border border-blue-500/50 rounded-lg p-6">
              <h3 className="text-white mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded transition-colors">
                  Disable User Account
                </button>
                <button className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded transition-colors">
                  Quarantine Workstation
                </button>
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors">
                  Generate Report
                </button>
                <button className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors">
                  Assign to Analyst
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
