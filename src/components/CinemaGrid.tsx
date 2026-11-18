import React from 'react';
import { Room, RoomStatus, FloorSelection } from '../types/room';
import { Check, Users, Wrench, ShieldCheck, Clock } from 'lucide-react';

interface CinemaGridProps {
  rooms: Room[];
  selectedRoomIds: string[];
  activeFilter: RoomStatus | 'all';
  activeFloor: FloorSelection;
  searchQuery: string;
  onRoomClick: (room: Room, event: React.MouseEvent) => void;
  onRoomDoubleClick: (room: Room) => void;
}

export const CinemaGrid: React.FC<CinemaGridProps> = ({
  rooms,
  selectedRoomIds,
  activeFilter,
  activeFloor,
  searchQuery,
  onRoomClick,
  onRoomDoubleClick,
}) => {
  // Filter rooms by floor
  const displayedRooms = React.useMemo(() => {
    if (activeFloor === 'all') return rooms;
    return rooms.filter((r) => r.floor === activeFloor);
  }, [rooms, activeFloor]);

  // Check if room matches filter/search
  const isHighlighted = (room: Room) => {
    if (activeFilter !== 'all' && room.status !== activeFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        room.id.toLowerCase().includes(q) ||
        (room.name && room.name.toLowerCase().includes(q)) ||
        (room.code && room.code.toLowerCase().includes(q)) ||
        (room.functionName && room.functionName.toLowerCase().includes(q)) ||
        (room.assignedTo && room.assignedTo.toLowerCase().includes(q)) ||
        (room.purpose && room.purpose.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  };

  // Chunk rooms into cinema rows of 8 (4 on left, 4 on right) with an aisle
  const rows = React.useMemo(() => {
    const chunked: Room[][] = [];
    const itemsPerRow = 8;
    for (let i = 0; i < displayedRooms.length; i += itemsPerRow) {
      chunked.push(displayedRooms.slice(i, i + itemsPerRow));
    }
    return chunked;
  }, [displayedRooms]);

  return (
    <div className="w-full select-none overflow-x-auto pb-4">
      {/* Outer Cinema Hall Container - White & Yellow Card */}
      <div className="min-w-[680px] max-w-4xl mx-auto p-6 sm:p-7 rounded-3xl bg-white border-2 border-zinc-200 shadow-md relative">
        {/* Subtle Pixel Yellow Grid Background Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#FACC15_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-40 rounded-3xl pointer-events-none" />

        {/* Rows of Square Cinema Boxes */}
        <div className="space-y-3 relative z-10 max-w-2xl mx-auto">
          {rows.map((rowRooms, rowIndex) => {
            const leftWing = rowRooms.slice(0, 4);
            const rightWing = rowRooms.slice(4, 8);

            return (
              <div
                key={rowIndex}
                className="flex items-center justify-center gap-3 sm:gap-5"
              >
                {/* Left wing (up to 4 square boxes) */}
                <div className="flex-1 grid grid-cols-4 gap-2.5 sm:gap-3.5">
                  {leftWing.map((room) => (
                    <RoomSquare
                      key={room.id}
                      room={room}
                      isSelected={selectedRoomIds.includes(room.id)}
                      isDimmed={!isHighlighted(room)}
                      onClick={(e) => onRoomClick(room, e)}
                      onDoubleClick={() => onRoomDoubleClick(room)}
                    />
                  ))}
                  {/* Fill empty spaces if row has fewer than 4 items */}
                  {Array.from({ length: 4 - leftWing.length }).map((_, i) => (
                    <div key={`empty-left-${i}`} className="w-full aspect-square" />
                  ))}
                </div>

                {/* Central Cinema Aisle Gap */}
                <div className="w-4 sm:w-6 flex flex-col items-center justify-center select-none py-1">
                  <div className="h-full w-px border-r-2 border-dashed border-yellow-400/80 my-1" />
                </div>

                {/* Right wing (up to 4 square boxes) */}
                <div className="flex-1 grid grid-cols-4 gap-2.5 sm:gap-3.5">
                  {rightWing.map((room) => (
                    <RoomSquare
                      key={room.id}
                      room={room}
                      isSelected={selectedRoomIds.includes(room.id)}
                      isDimmed={!isHighlighted(room)}
                      onClick={(e) => onRoomClick(room, e)}
                      onDoubleClick={() => onRoomDoubleClick(room)}
                    />
                  ))}
                  {/* Fill empty spaces if right wing has fewer than 4 items */}
                  {Array.from({ length: 4 - rightWing.length }).map((_, i) => (
                    <div key={`empty-right-${i}`} className="w-full aspect-square" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface RoomSquareProps {
  room: Room;
  isSelected: boolean;
  isDimmed: boolean;
  onClick: (e: React.MouseEvent) => void;
  onDoubleClick: () => void;
}

const RoomSquare: React.FC<RoomSquareProps> = ({
  room,
  isSelected,
  isDimmed,
  onClick,
  onDoubleClick,
}) => {
  // Compute style based on status in White & Yellow theme
  let containerStyle = '';
  let badgeStyle = '';
  let statusText = '';
  let iconElement = null;

  switch (room.status) {
    case 'tidak_dipakai':
      containerStyle =
        'bg-white border-2 border-zinc-300 hover:border-yellow-400 hover:bg-[#FEFCE8] text-zinc-900 shadow-sm';
      badgeStyle = 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-black';
      statusText = 'Kosong';
      iconElement = <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />;
      break;

    case 'sedang_dipakai':
      containerStyle =
        'bg-[#F0F9FF] border-2 border-sky-500 hover:border-sky-600 hover:bg-[#E0F2FE] text-sky-950 shadow-[2px_2px_0px_#0284c7]';
      badgeStyle = 'bg-sky-500 text-white font-black';
      statusText = 'Dipakai';
      iconElement = <Users className="w-3.5 h-3.5 text-sky-600" />;
      break;

    case 'sedang_diperbaiki':
      containerStyle =
        'bg-[#FFFBEB] border-2 border-[#FF6B35] hover:border-orange-600 hover:bg-[#FEF3C7] text-amber-950 shadow-[2px_2px_0px_#ea580c]';
      badgeStyle = 'bg-[#FF6B35] text-white font-black';
      statusText = 'Perbaikan';
      iconElement = <Wrench className="w-3.5 h-3.5 text-amber-600 animate-pulse" />;
      break;
  }

  const accessibleLabel = `Ruang ${room.id} (${room.code || ''}) - ${room.functionName || room.name}, Lantai ${room.floor || 1}, Status: ${
    room.status === 'tidak_dipakai'
      ? 'Tidak Dipakai (Tersedia)'
      : room.status === 'sedang_dipakai'
      ? `Sedang Dipakai (${room.assignedTo || 'Terisi'})`
      : `Sedang Diperbaiki (${room.purpose || 'Maintenance'})`
  }`;

  return (
    <div className="relative group">
      <button
        type="button"
        aria-label={accessibleLabel}
        data-testid={`room-${room.id}`}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
        className={`w-full aspect-square rounded-xl border-2 p-1.5 sm:p-2 flex flex-col justify-between items-center transition-all duration-150 relative cursor-pointer ${containerStyle} ${
          isSelected
            ? 'ring-4 ring-yellow-400 ring-offset-2 ring-offset-white scale-[1.05] z-20 shadow-md'
            : ''
        } ${isDimmed ? 'opacity-25 grayscale-[70%] hover:opacity-100 hover:grayscale-0' : 'opacity-100'}`}
      >
        {/* Top bar inside square: Room Numeric ID & Status Icon */}
        <div className="w-full flex items-center justify-between gap-1">
          <span className="font-mono text-xs sm:text-sm font-black tracking-tight text-zinc-950">
            {room.id}
          </span>
          <span className="shrink-0">{iconElement}</span>
        </div>

        {/* Center / Body: Occupant name or capacity */}
        <div className="my-auto text-center w-full">
          {isSelected ? (
            <div className="w-6 h-6 rounded-full bg-[#FFDE00] text-zinc-950 border border-zinc-900 flex items-center justify-center mx-auto shadow-sm">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
          ) : (
            <div className="w-full truncate px-0.5">
              {room.status === 'sedang_dipakai' && room.assignedTo ? (
                <span className="block text-[10px] font-black text-sky-800 truncate">
                  {room.assignedTo.split(' ')[0]}
                </span>
              ) : room.status === 'sedang_diperbaiki' ? (
                <span className="block text-[9px] font-black uppercase text-[#EA580C] tracking-wider">
                  SERVIS
                </span>
              ) : (
                <span className="block text-[10px] text-zinc-600 font-mono font-bold truncate">
                  {room.code ? room.code.replace('Delta ', '') : `${room.capacity || 10}p`}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Bottom Tag */}
        <div className="w-full flex items-center justify-center">
          <span
            className={`w-full py-0.5 rounded text-[9px] font-mono font-black uppercase text-center tracking-tight ${badgeStyle}`}
          >
            {statusText}
          </span>
        </div>
      </button>

      {/* Hover Quick Tooltip (Shows full Delta code and Function) */}
      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-3 rounded-xl bg-white border-2 border-zinc-900 shadow-2xl text-xs z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-1.5 mb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="font-black font-mono text-zinc-950 text-sm">#{room.id}</span>
            <span className="px-1.5 py-0.2 rounded bg-[#FEF08A] text-[10px] font-mono font-bold text-zinc-950 border border-yellow-400">
              {room.code || `R${room.id}`}
            </span>
          </div>
          <span className="text-[10px] text-amber-700 font-mono font-bold">Lantai {room.floor || 1}</span>
        </div>

        <p className="font-bold text-zinc-900 leading-tight">{room.functionName || room.name}</p>

        <p className="text-[11px] text-zinc-600 mt-1">
          Status:{' '}
          <span
            className={`font-bold ${
              room.status === 'tidak_dipakai'
                ? 'text-emerald-700'
                : room.status === 'sedang_dipakai'
                ? 'text-sky-700'
                : 'text-[#EA580C]'
            }`}
          >
            {room.status === 'tidak_dipakai'
              ? 'Tidak Dipakai'
              : room.status === 'sedang_dipakai'
              ? 'Sedang Dipakai'
              : 'Sedang Diperbaiki'}
          </span>
        </p>

        {room.assignedTo && (
          <p className="text-[11px] text-sky-800 mt-1 truncate">
            <span className="text-zinc-500">Pemakai:</span> {room.assignedTo}
          </p>
        )}

        {room.purpose && (
          <p className="text-[11px] text-zinc-700 mt-0.5 truncate">
            <span className="text-zinc-500">Agenda:</span> {room.purpose}
          </p>
        )}

        {room.startTime && (
          <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-1">
            <Clock className="w-3 h-3 text-zinc-400" />
            <span>
              {room.startTime} - {room.endTime || 'Selesai'}
            </span>
          </div>
        )}

        <div className="mt-2 pt-1 border-t border-zinc-200 text-[9px] text-zinc-500 font-mono flex justify-between items-center">
          <span>Kapasitas: {room.capacity} org</span>
          <span className="text-amber-600 font-bold">Klik utk tandai</span>
        </div>
      </div>
    </div>
  );
};
