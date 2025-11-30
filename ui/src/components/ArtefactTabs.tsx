import { useState } from 'react';
import { Shield, FileText, Usb, Globe, AlertTriangle } from 'lucide-react';

const tabs = [
  { id: 'auth', label: 'Authentication Logs', icon: Shield },
  { id: 'file', label: 'File Activity', icon: FileText },
  { id: 'usb', label: 'USB Events', icon: Usb },
  { id: 'web', label: 'Web Activity', icon: Globe },
  { id: 'exfil', label: 'Exfiltration Evidence', icon: AlertTriangle }
];

const mockData: Record<string, any[]> = {
  auth: [
    { timestamp: '2024-11-27 02:47:12', eventType: 'Login Success', details: 'User: ACM2278, Workstation: WS-5832', source: 'ActiveDirectory', correlationId: 'COR-8832-A' },
    { timestamp: '2024-11-27 02:47:15', eventType: 'Privilege Escalation', details: 'Elevated to admin context', source: 'ActiveDirectory', correlationId: 'COR-8832-A' },
    { timestamp: '2024-11-27 03:18:29', eventType: 'Logout', details: 'Session terminated normally', source: 'ActiveDirectory', correlationId: 'COR-8832-A' }
  ],
  file: [
    { timestamp: '2024-11-27 02:51:33', eventType: 'Directory Access', details: '/projects/classified/ - READ', source: 'FileAudit', correlationId: 'COR-8832-B' },
    { timestamp: '2024-11-27 02:52:18', eventType: 'File Read', details: 'quantum_processor_v2.pdf (4.2MB)', source: 'FileAudit', correlationId: 'COR-8832-B' },
    { timestamp: '2024-11-27 02:58:44', eventType: 'Archive Created', details: 'export_2024.zip (142MB) - 47 files', source: 'FileAudit', correlationId: 'COR-8832-C' }
  ],
  usb: [
    { timestamp: '2024-11-27 02:55:08', eventType: 'Device Connected', details: 'SanDisk Ultra 64GB - Serial: 4C530001234567', source: 'USBMonitor', correlationId: 'COR-8832-D' },
    { timestamp: '2024-11-27 02:55:12', eventType: 'Volume Mounted', details: 'Drive Letter: E:, Capacity: 58.3GB', source: 'USBMonitor', correlationId: 'COR-8832-D' },
    { timestamp: '2024-11-27 03:15:22', eventType: 'Device Ejected', details: 'Safe removal completed', source: 'USBMonitor', correlationId: 'COR-8832-D' }
  ],
  web: [
    { timestamp: '2024-11-27 03:10:33', eventType: 'HTTPS Connection', details: 'transfer-now.io:443 (185.199.108.153)', source: 'ProxyLog', correlationId: 'COR-8832-E' },
    { timestamp: '2024-11-27 03:12:44', eventType: 'POST Request', details: 'Upload initiated - 142MB payload', source: 'ProxyLog', correlationId: 'COR-8832-E' },
    { timestamp: '2024-11-27 03:14:08', eventType: 'Transfer Complete', details: 'HTTP 200 - Upload successful', source: 'ProxyLog', correlationId: 'COR-8832-E' }
  ],
  exfil: [
    { timestamp: '2024-11-27 03:12:44', eventType: 'Data Exfiltration', details: 'Large file upload detected to external service', source: 'DLP_Engine', correlationId: 'COR-8832-E' },
    { timestamp: '2024-11-27 03:13:15', eventType: 'Policy Violation', details: 'Sensitive file transfer outside approved channels', source: 'DLP_Engine', correlationId: 'COR-8832-E' },
    { timestamp: '2024-11-27 03:14:18', eventType: 'Alert Generated', details: 'High-severity insider threat alert triggered', source: 'SIEM', correlationId: 'COR-8832-E' }
  ]
};

interface ArtefactTabsProps {
  onEventClick: (event: any) => void;
}

export function ArtefactTabs({ onEventClick }: ArtefactTabsProps) {
  const [activeTab, setActiveTab] = useState('auth');

  return (
    <div className="bg-[#0f1419] border border-gray-800 rounded-lg overflow-hidden">
      {/* Tab Headers */}
      <div className="flex border-b border-gray-800 overflow-x-auto">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600/20 text-blue-400 border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-900/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs text-gray-400">Timestamp</th>
              <th className="px-4 py-3 text-left text-xs text-gray-400">Event Type</th>
              <th className="px-4 py-3 text-left text-xs text-gray-400">Details</th>
              <th className="px-4 py-3 text-left text-xs text-gray-400">Source Log</th>
              <th className="px-4 py-3 text-left text-xs text-gray-400">Correlation ID</th>
            </tr>
          </thead>
          <tbody>
            {mockData[activeTab].map((row, index) => (
              <tr
                key={index}
                onClick={() => onEventClick({ ...row, tabType: activeTab })}
                className="border-t border-gray-800 hover:bg-gray-800/50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 text-sm text-gray-300">{row.timestamp}</td>
                <td className="px-4 py-3 text-sm text-white">{row.eventType}</td>
                <td className="px-4 py-3 text-sm text-gray-400">{row.details}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{row.source}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs">
                    {row.correlationId}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
