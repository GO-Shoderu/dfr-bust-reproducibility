import { LogIn, FileSearch, Usb, Upload, LogOut } from 'lucide-react';

const timelineEvents = [
  {
    id: 1,
    type: 'Login',
    icon: LogIn,
    time: '02:47:12',
    color: 'blue',
    details: 'User authenticated from WS-5832'
  },
  {
    id: 2,
    type: 'File Access',
    icon: FileSearch,
    time: '02:51:33',
    color: 'yellow',
    details: 'Accessed /projects/classified/'
  },
  {
    id: 3,
    type: 'USB Insert',
    icon: Usb,
    time: '02:55:08',
    color: 'red',
    details: 'SanDisk Ultra 64GB mounted'
  },
  {
    id: 4,
    type: 'External Upload',
    icon: Upload,
    time: '03:12:44',
    color: 'red',
    details: 'POST to transfer-now.io (142MB)'
  },
  {
    id: 5,
    type: 'Logout',
    icon: LogOut,
    time: '03:18:29',
    color: 'blue',
    details: 'Session terminated'
  }
];

interface ForensicTimelineProps {
  onEventClick: (event: any) => void;
}

export function ForensicTimeline({ onEventClick }: ForensicTimelineProps) {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'red': return 'bg-red-500/20 border-red-500 text-red-400';
      case 'yellow': return 'bg-yellow-500/20 border-yellow-500 text-yellow-400';
      case 'blue': return 'bg-blue-500/20 border-blue-500 text-blue-400';
      default: return 'bg-gray-500/20 border-gray-500 text-gray-400';
    }
  };

  return (
    <div className="bg-[#0f1419] border border-gray-800 rounded-lg p-6">
      <h2 className="text-lg text-white mb-6">Forensic Timeline</h2>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-800"></div>
        
        {/* Timeline events */}
        <div className="relative flex justify-between">
          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <button
                key={event.id}
                onClick={() => onEventClick(event)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-full border-2 ${getColorClasses(event.color)} flex items-center justify-center group-hover:scale-110 transition-transform backdrop-blur-sm`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <div className="text-sm text-white mb-1">{event.type}</div>
                  <div className="text-xs text-gray-400">{event.time}</div>
                </div>
                <div className="absolute top-20 w-48 pt-8 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="bg-gray-900 border border-gray-700 rounded p-2 text-xs text-gray-300 text-center">
                    {event.details}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
