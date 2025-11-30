import { useState } from 'react';
import { X, FileText, Download, Shield, CheckCircle, Clock } from 'lucide-react';

const artefacts = [
  { name: 'auth_log.json', size: '24 KB', type: 'Authentication Logs', hash: '' },
  { name: 'usb_events.csv', size: '8 KB', type: 'USB Activity', hash: '' },
  { name: 'file_access.csv', size: '156 KB', type: 'File System Audit', hash: '' },
  { name: 'exfiltration.json', size: '12 KB', type: 'Network Traffic', hash: '' }
];

const chainOfCustody = [
  {
    timestamp: '2024-11-27 14:32:18 UTC',
    action: 'Evidence Collection Initiated',
    analyst: 'system_auto',
    status: 'completed'
  },
  {
    timestamp: '2024-11-27 14:32:22 UTC',
    action: 'Artefacts Gathered',
    analyst: 'system_auto',
    status: 'completed'
  },
  {
    timestamp: '2024-11-27 14:35:41 UTC',
    action: 'Hashes Generated',
    analyst: 'analyst_m.johnson',
    status: 'pending'
  },
  {
    timestamp: '2024-11-27 14:36:00 UTC',
    action: 'Chain-of-Custody Sealed',
    analyst: 'analyst_m.johnson',
    status: 'pending'
  }
];

interface EvidenceModalProps {
  onClose: () => void;
}

export function EvidenceModal({ onClose }: EvidenceModalProps) {
  const [hashesGenerated, setHashesGenerated] = useState(false);
  const [artefactList, setArtefactList] = useState(artefacts);

  const generateHashes = () => {
    const updatedArtefacts = artefactList.map(art => ({
      ...art,
      hash: generateRandomHash()
    }));
    setArtefactList(updatedArtefacts);
    setHashesGenerated(true);
  };

  const generateRandomHash = () => {
    const chars = '0123456789abcdef';
    let hash = '';
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash;
  };

  const exportPDF = () => {
    alert('Chain-of-Custody PDF exported successfully. Evidence bundle sealed and ready for legal review.');
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0f1419] border border-gray-800 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-blue-500" />
            <div>
              <h2 className="text-xl text-white">Preserve Evidence Bundle</h2>
              <p className="text-sm text-gray-400">Case ID: EVT-2024-11-27-8832</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
            {/* Left Side - Artefacts */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-white mb-4">Evidence Artefacts</h3>
                <div className="space-y-3">
                  {artefactList.map((art, index) => (
                    <div key={index} className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-400" />
                          <div>
                            <div className="text-white">{art.name}</div>
                            <div className="text-xs text-gray-400">{art.type} • {art.size}</div>
                          </div>
                        </div>
                        <Download className="w-4 h-4 text-gray-500 cursor-pointer hover:text-gray-300" />
                      </div>
                      {art.hash && (
                        <div className="mt-2 pt-2 border-t border-gray-800">
                          <div className="text-xs text-gray-400 mb-1">SHA-256 Hash</div>
                          <div className="text-xs font-mono text-green-400 break-all">{art.hash}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={generateHashes}
                  disabled={hashesGenerated}
                  className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                    hashesGenerated
                      ? 'bg-green-600/20 text-green-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {hashesGenerated ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Hashes Generated
                    </>
                  ) : (
                    <>
                      <Shield className="w-5 h-5" />
                      Generate SHA-256 Hashes
                    </>
                  )}
                </button>
                <button
                  onClick={exportPDF}
                  disabled={!hashesGenerated}
                  className={`flex-1 px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                    hashesGenerated
                      ? 'bg-purple-600 hover:bg-purple-700 text-white'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Download className="w-5 h-5" />
                  Export Chain-of-Custody PDF
                </button>
              </div>

              {/* Evidence Info */}
              <div className="bg-blue-950/30 border border-blue-500/30 rounded-lg p-4">
                <h4 className="text-blue-400 mb-2">Evidence Preservation Guidelines</h4>
                <ul className="space-y-1 text-sm text-gray-300">
                  <li>• All artefacts are cryptographically hashed for integrity verification</li>
                  <li>• Chain-of-custody is automatically tracked and timestamped</li>
                  <li>• Evidence bundle is suitable for legal proceedings</li>
                  <li>• Export includes full audit trail and analyst annotations</li>
                </ul>
              </div>
            </div>

            {/* Right Side - Chain of Custody */}
            <div>
              <h3 className="text-white mb-4">Chain-of-Custody Timeline</h3>
              <div className="space-y-3">
                {chainOfCustody.map((entry, index) => (
                  <div key={index} className="relative pl-6 pb-4">
                    {/* Timeline line */}
                    {index < chainOfCustody.length - 1 && (
                      <div className="absolute left-2 top-6 bottom-0 w-px bg-gray-800"></div>
                    )}
                    {/* Timeline dot */}
                    <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 ${
                      entry.status === 'completed'
                        ? 'bg-green-500 border-green-500'
                        : 'bg-gray-800 border-gray-600'
                    }`}></div>
                    
                    <div className="bg-gray-900/50 border border-gray-800 rounded p-3">
                      <div className="flex items-start gap-2 mb-1">
                        <Clock className="w-3 h-3 text-gray-500 mt-1 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-white mb-1">{entry.action}</div>
                          <div className="text-xs text-gray-400">{entry.timestamp}</div>
                          <div className="text-xs text-gray-500 mt-1">By: {entry.analyst}</div>
                        </div>
                      </div>
                      {entry.status === 'completed' && (
                        <div className="mt-2">
                          <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded">
                            Completed
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gray-900/50 border border-gray-800 rounded">
                <div className="text-xs text-gray-400 mb-2">Current Analyst</div>
                <div className="text-white">M. Johnson (analyst_m.johnson)</div>
                <div className="text-xs text-gray-500 mt-1">Security Operations Team</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
