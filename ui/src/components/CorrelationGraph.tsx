import { User, Usb, FileText, Globe } from 'lucide-react';

const nodes = [
  { id: 'user', label: 'ACM2278', icon: User, x: 50, y: 50, color: 'blue' },
  { id: 'usb', label: 'USB Device', icon: Usb, x: 20, y: 20, color: 'red' },
  { id: 'files', label: 'Classified Files', icon: FileText, x: 80, y: 20, color: 'yellow' },
  { id: 'external', label: 'transfer-now.io', icon: Globe, x: 50, y: 80, color: 'red' }
];

const edges = [
  { from: 'user', to: 'usb' },
  { from: 'user', to: 'files' },
  { from: 'user', to: 'external' },
  { from: 'files', to: 'external' }
];

export function CorrelationGraph() {
  const getNodePosition = (x: number, y: number) => ({
    left: `${x}%`,
    top: `${y}%`
  });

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
      <h2 className="text-lg text-white mb-4">Correlation Graph</h2>
      
      <div className="relative h-80 bg-gray-900/30 rounded border border-gray-800">
        {/* SVG for edges */}
        <svg className="absolute inset-0 w-full h-full">
          {edges.map((edge, index) => {
            const fromNode = nodes.find(n => n.id === edge.from)!;
            const toNode = nodes.find(n => n.id === edge.to)!;
            return (
              <line
                key={index}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke="#374151"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map(node => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={getNodePosition(node.x, node.y)}
            >
              <div className={`w-16 h-16 rounded-full border-2 ${getColorClasses(node.color)} flex items-center justify-center backdrop-blur-sm`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                <div className="text-xs text-gray-300">{node.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500"></div>
          <span>High Risk</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500"></div>
          <span>Medium Risk</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <div className="w-3 h-3 rounded-full bg-blue-500/20 border border-blue-500"></div>
          <span>Entity</span>
        </div>
      </div>
    </div>
  );
}
