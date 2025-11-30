import { Clock, Usb, FileWarning, Globe } from 'lucide-react';

const insights = [
  {
    icon: Clock,
    severity: 'red',
    title: 'After-hours login',
    description: 'User authenticated at 02:47 AM from workstation WS-5832, outside normal business hours (9 AM - 6 PM).'
  },
  {
    icon: Usb,
    severity: 'red',
    title: 'Removable drive mounted',
    description: 'USB device (SanDisk Ultra 64GB) connected 8 minutes after login. Device ID: USB\\VID_0781&PID_5581.'
  },
  {
    icon: FileWarning,
    severity: 'yellow',
    title: 'Accessed unusual files',
    description: 'Read access to 47 files in /projects/classified/ directory. First-time access to this path for user.'
  },
  {
    icon: Globe,
    severity: 'red',
    title: 'Outbound connection to external site',
    description: 'HTTPS POST request to file-sharing service (transfer-now.io) containing 142MB archive. IP: 185.199.108.153.'
  }
];

export function EvidenceSummary() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'red': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'yellow': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'blue': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
      <h2 className="text-lg text-white mb-4">Key Forensic Insights</h2>
      <div className="space-y-4">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="flex gap-3">
              <div className={`p-2 rounded-lg border ${getSeverityColor(insight.severity)} shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white mb-1">{insight.title}</div>
                <div className="text-sm text-gray-400 leading-relaxed">{insight.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
