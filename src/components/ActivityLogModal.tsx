import React from 'react';
import { ActivityLog } from '../types/room';
import { STATUS_CONFIG } from '../utils/roomLogic';
import { X, History, Trash2, ArrowRight } from 'lucide-react';

interface ActivityLogModalProps {
  logs: ActivityLog[];
  isOpen: boolean;
  onClose: () => void;
  onClearLogs: () => void;
}

export const ActivityLogModal: React.FC<ActivityLogModalProps> = ({
  logs,
  isOpen,
  onClose,
  onClearLogs,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="log-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-white border-3 border-zinc-900 shadow-[6px_6px_0px_#18181b] p-6 overflow-hidden max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-zinc-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFDE00] border-2 border-zinc-900 flex items-center justify-center text-zinc-950 shadow-[2px_2px_0px_#18181b]">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 id="log-dialog-title" className="text-base font-black text-zinc-900 font-mono">
                RIWAYAT AKTIVITAS
              </h2>
              <p className="text-xs text-zinc-600">
                Catatan perubahan status 40 ruangan Gedung Delta Lead
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Tutup Riwayat"
            className="p-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-950 border border-zinc-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of activity items */}
        <div className="flex-1 overflow-y-auto py-4 space-y-2.5 pr-1">
          {logs.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 text-xs font-mono">
              Belum ada riwayat aktivitas penandaan.
            </div>
          ) : (
            logs.map((log) => {
              const prevCfg = STATUS_CONFIG[log.prevStatus];
              const newCfg = STATUS_CONFIG[log.newStatus];
              const time = new Date(log.timestamp).toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              });

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs flex items-center justify-between gap-3 hover:bg-zinc-100/70 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-zinc-950 bg-[#FFDE00] px-1.5 py-0.5 rounded border border-zinc-900 text-[11px]">
                        {log.roomId}
                      </span>
                      <span className="text-zinc-900 font-bold truncate max-w-[150px]">
                        {log.roomName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px]">
                      <span className={`px-2 py-0.5 rounded font-bold border ${prevCfg.badgeBg}`}>
                        {prevCfg.label}
                      </span>
                      <ArrowRight className="w-3 h-3 text-zinc-400" />
                      <span className={`px-2 py-0.5 rounded font-bold border ${newCfg.badgeBg}`}>
                        {newCfg.label}
                      </span>
                    </div>

                    {log.note && (
                      <p className="text-[11px] text-zinc-600 mt-1 italic">
                        &quot;{log.note}&quot;
                      </p>
                    )}
                  </div>

                  <span className="text-[10px] font-mono text-zinc-500 shrink-0 font-medium">
                    {time}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-zinc-200 flex items-center justify-between">
          <button
            onClick={onClearLogs}
            disabled={logs.length === 0}
            className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-red-600 disabled:opacity-40 transition-colors font-medium"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Catatan Riwayat</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs text-white font-bold border-2 border-zinc-900 transition-colors shadow-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
