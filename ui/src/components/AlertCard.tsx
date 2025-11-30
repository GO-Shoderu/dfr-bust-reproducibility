import { AlertTriangle } from 'lucide-react';
import { AnomalyGauge } from './AnomalyGauge';

export function AlertCard() {
  return (
    <div className="bg-gradient-to-br from-red-950/40 to-red-900/20 border-2 border-red-500/50 rounded-lg p-6">
      <div className="flex items-start gap-4 mb-6">
        <div className="p-3 bg-red-500/20 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl text-white mb-1">High-Risk Anomalous User-Day Detected</h2>
          <p className="text-sm text-red-300">Immediate investigation required</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-3">
          <div>
            <div className="text-xs text-gray-400 mb-1">User ID</div>
            <div className="text-white">ACM2278</div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Department</div>
            <div className="text-white">Sales – Cloud Services</div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Detection Date</div>
            <div className="text-white">2024-11-27 14:32:18 UTC</div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Model Used</div>
            <div className="text-white">Isolation Forest v3.2</div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <AnomalyGauge score={87} threshold={75} />
        </div>
      </div>
    </div>
  );
}
