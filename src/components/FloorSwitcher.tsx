import React from 'react';
import { FloorSelection, Room } from '../types/room';
import { FLOOR_INFO, calculateRoomStats } from '../utils/roomLogic';
import { Layers, ArrowUpDown, MapPin } from 'lucide-react';

interface FloorSwitcherProps {
  activeFloor: FloorSelection;
  onSelectFloor: (floor: FloorSelection) => void;
  allRooms: Room[];
}

export const FloorSwitcher: React.FC<FloorSwitcherProps> = ({
  activeFloor,
  onSelectFloor,
  allRooms,
}) => {
  // Compute room stats for current selection
  const currentRooms = activeFloor === 'all' ? allRooms : allRooms.filter((r) => r.floor === activeFloor);
  const currentStats = calculateRoomStats(currentRooms);

  return (
    <div className="w-full space-y-3">
      {/* Floor Selection Navigation Bar - White & Yellow Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border-2 border-zinc-200 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FEF08A] border-2 border-zinc-900 flex items-center justify-center text-zinc-900 shadow-[1px_1px_0px_#18181b]">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-zinc-950 font-mono">
              PILIH LANTAI
            </span>
            <span className="text-xs text-zinc-500 hidden sm:inline ml-2 font-medium">
              (Ganti denah per lantai)
            </span>
          </div>
        </div>

        {/* Floor Buttons */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Semua Lantai */}
          <button
            type="button"
            onClick={() => onSelectFloor('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 'all'
                ? 'bg-[#FFDE00] text-zinc-950 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                : 'bg-zinc-100 text-zinc-800 hover:bg-yellow-50 border border-zinc-300'
            }`}
          >
            Semua (40)
          </button>

          {/* Lantai 1 */}
          <button
            type="button"
            onClick={() => onSelectFloor(1)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 1
                ? 'bg-[#FFDE00] text-zinc-950 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                : 'bg-zinc-100 text-zinc-800 hover:bg-yellow-50 border border-zinc-300'
            }`}
          >
            <span>Lantai 1</span>
            <span className="px-1.5 py-0.2 rounded-md bg-zinc-900 text-[#FFDE00] text-[10px] font-black">
              16
            </span>
          </button>

          {/* Lantai 2 */}
          <button
            type="button"
            onClick={() => onSelectFloor(2)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 2
                ? 'bg-[#FFDE00] text-zinc-950 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                : 'bg-zinc-100 text-zinc-800 hover:bg-yellow-50 border border-zinc-300'
            }`}
          >
            <span>Lantai 2</span>
            <span className="px-1.5 py-0.2 rounded-md bg-zinc-900 text-[#FFDE00] text-[10px] font-black">
              14
            </span>
          </button>

          {/* Lantai 3 */}
          <button
            type="button"
            onClick={() => onSelectFloor(3)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              activeFloor === 3
                ? 'bg-[#FFDE00] text-zinc-950 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] font-black'
                : 'bg-zinc-100 text-zinc-800 hover:bg-yellow-50 border border-zinc-300'
            }`}
          >
            <span>Lantai 3</span>
            <span className="px-1.5 py-0.2 rounded-md bg-zinc-900 text-[#FFDE00] text-[10px] font-black">
              10
            </span>
          </button>
        </div>
      </div>

      {/* Prominent Active Floor Indicator Banner - White & Yellow Neo-card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FEF9C3] via-[#FFFBEB] to-white border-2 border-zinc-900 p-4 sm:p-5 shadow-[3px_3px_0px_#18181b] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-zinc-950 text-[#FFDE00] font-black font-mono text-lg flex items-center justify-center border-2 border-zinc-900 shadow-sm shrink-0">
            {activeFloor === 'all' ? 'ALL' : `L${activeFloor}`}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-900 font-extrabold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="underline decoration-yellow-500 font-black">GEDUNG DELTA LEAD JATINANGOR</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 text-zinc-700">
                  <ArrowUpDown className="w-3 h-3" /> SEKARANG MENAMPILKAN
                </span>
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-zinc-950 tracking-tight font-mono mt-0.5">
              {activeFloor === 'all'
                ? 'SEMUA LANTAI (40 RUANGAN TERDAFTAR)'
                : `${FLOOR_INFO[activeFloor].name} — ${FLOOR_INFO[activeFloor].subtitle}`}
            </h2>
          </div>
        </div>

        {/* Floor Quick Mini Counter */}
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold flex-wrap">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>{currentStats.tidakDipakai} Tersedia</span>
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 border border-sky-300">
            <span className="w-2 h-2 rounded-full bg-sky-600" />
            <span>{currentStats.sedangDipakai} Dipakai</span>
          </span>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300">
            <span className="w-2 h-2 rounded-full bg-amber-600" />
            <span>{currentStats.sedangDiperbaiki} Perbaikan</span>
          </span>
        </div>
      </div>
    </div>
  );
};
