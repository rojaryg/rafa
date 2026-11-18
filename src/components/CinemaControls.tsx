import React from 'react';
import { PaintMode, RoomStatus, RoomStats } from '../types/room';
import {
  CheckCircle2,
  Users,
  Wrench,
  RotateCw,
  MousePointer,
  Search,
  Filter,
  CheckSquare,
  X,
  Brush,
} from 'lucide-react';

interface CinemaControlsProps {
  paintMode: PaintMode;
  onSelectPaintMode: (mode: PaintMode) => void;
  statusFilter: RoomStatus | 'all';
  onSelectFilter: (filter: RoomStatus | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedRoomIds: string[];
  onClearSelection: () => void;
  onBulkApplyStatus: (status: RoomStatus) => void;
  stats: RoomStats;
}

export const CinemaControls: React.FC<CinemaControlsProps> = ({
  paintMode,
  onSelectPaintMode,
  statusFilter,
  onSelectFilter,
  searchQuery,
  onSearchChange,
  selectedRoomIds,
  onClearSelection,
  onBulkApplyStatus,
  stats,
}) => {
  return (
    <div className="w-full space-y-4">
      {/* Multi-selection Floating/Active Bar (If rooms selected) */}
      {selectedRoomIds.length > 0 && (
        <div className="p-3 sm:p-4 rounded-2xl border-2 border-zinc-900 bg-[#FFFBEB] shadow-[3px_3px_0px_#18181b] flex flex-wrap items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-amber-600" />
            <span className="text-sm font-bold text-zinc-950 font-mono">
              {selectedRoomIds.length} Ruangan Dipilih
            </span>
            <span className="text-xs text-zinc-600 font-mono hidden sm:inline">
              ({selectedRoomIds.join(', ')})
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <span className="text-xs font-bold text-zinc-700 mr-1 hidden sm:inline">
              Tandai sebagai:
            </span>
            <button
              onClick={() => onBulkApplyStatus('tidak_dipakai')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Tidak Dipakai</span>
            </button>
            <button
              onClick={() => onBulkApplyStatus('sedang_dipakai')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white transition-colors shadow-sm cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Sedang Dipakai</span>
            </button>
            <button
              onClick={() => onBulkApplyStatus('sedang_diperbaiki')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FF6B35] hover:bg-orange-600 text-white transition-colors shadow-sm cursor-pointer"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Perbaikan</span>
            </button>
            <button
              onClick={onClearSelection}
              className="p-1.5 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200 transition-colors cursor-pointer"
              title="Batal Pilih"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mode Penandaan Mandiri Tools - White & Yellow Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-zinc-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tool Selector */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Brush className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-black uppercase tracking-wider text-zinc-950 font-mono">
                PILIH METODE TANDAI MANDIRI
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#FEF9C3] border border-yellow-300 text-zinc-800 font-mono font-bold">
                Pilih kuas lalu klik kotak ruangan
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Select & Detail */}
              <button
                type="button"
                onClick={() => onSelectPaintMode('select')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  paintMode === 'select'
                    ? 'bg-zinc-950 text-white shadow-sm ring-2 ring-yellow-400 font-extrabold'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border border-zinc-300'
                }`}
              >
                <MousePointer className="w-3.5 h-3.5" />
                <span>Pilih & Detail</span>
              </button>

              {/* Cycle Mode */}
              <button
                type="button"
                onClick={() => onSelectPaintMode('cycle')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  paintMode === 'cycle'
                    ? 'bg-[#FFDE00] text-zinc-950 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                    : 'bg-white hover:bg-yellow-50 text-zinc-800 border border-zinc-300'
                }`}
                title="Setiap klik pada kotak ruangan akan langsung mengganti status ke status berikutnya"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Siklus Cepat (1-Klik)</span>
              </button>

              {/* Paint: Tidak Dipakai */}
              <button
                type="button"
                onClick={() => onSelectPaintMode('tidak_dipakai')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  paintMode === 'tidak_dipakai'
                    ? 'bg-emerald-500 text-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block border border-white" />
                <span>Kuas: Tidak Dipakai</span>
              </button>

              {/* Paint: Sedang Dipakai */}
              <button
                type="button"
                onClick={() => onSelectPaintMode('sedang_dipakai')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  paintMode === 'sedang_dipakai'
                    ? 'bg-sky-500 text-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-300'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block border border-white" />
                <span>Kuas: Sedang Dipakai</span>
              </button>

              {/* Paint: Sedang Diperbaiki */}
              <button
                type="button"
                onClick={() => onSelectPaintMode('sedang_diperbaiki')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  paintMode === 'sedang_diperbaiki'
                    ? 'bg-[#FF6B35] text-white border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-300'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B35] inline-block border border-white" />
                <span>Kuas: Perbaikan</span>
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari ruang (misal: 01, Budi)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-50 border-2 border-zinc-200 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-300 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills / Legend as Filter */}
        <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1 text-zinc-600">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <span className="font-bold">Filter Tampilan:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => onSelectFilter('all')}
              className={`px-3 py-1 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-zinc-950 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              Semua ({stats.total})
            </button>

            <button
              onClick={() => onSelectFilter('tidak_dipakai')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                statusFilter === 'tidak_dipakai'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Tidak Dipakai ({stats.tidakDipakai})</span>
            </button>

            <button
              onClick={() => onSelectFilter('sedang_dipakai')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                statusFilter === 'sedang_dipakai'
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>Sedang Dipakai ({stats.sedangDipakai})</span>
            </button>

            <button
              onClick={() => onSelectFilter('sedang_diperbaiki')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono font-bold transition-all cursor-pointer ${
                statusFilter === 'sedang_diperbaiki'
                  ? 'bg-[#FF6B35] text-white shadow-sm'
                  : 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
              <span>Sedang Diperbaiki ({stats.sedangDiperbaiki})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
