import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Room, RoomStatus, PaintMode, ActivityLog, FloorSelection } from './types/room';
import {
  generateInitialRooms,
  calculateRoomStats,
  cycleRoomStatus,
  bulkUpdateRooms,
  FLOOR_INFO,
} from './utils/roomLogic';
import { soundFx } from './utils/sound';
import { HeaderStats } from './components/HeaderStats';
import { CinemaControls } from './components/CinemaControls';
import { CinemaGrid } from './components/CinemaGrid';
import { FloorSwitcher } from './components/FloorSwitcher';
import { RoomDetailModal } from './components/RoomDetailModal';
import { ActivityLogModal } from './components/ActivityLogModal';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const STORAGE_KEY_ROOMS = 'ruanggrid_rooms_v5';
const STORAGE_KEY_LOGS = 'ruanggrid_logs_v5';
const STORAGE_KEY_SOUND = 'ruanggrid_sound_v5';

export default function App() {
  // 1. Initial State with LocalStorage fallbacks
  const [rooms, setRooms] = useState<Room[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ROOMS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          Array.isArray(parsed) &&
          parsed.length === 40 &&
          parsed.every(
            (r: any) =>
              r &&
              typeof r.id === 'string' &&
              typeof r.code === 'string' &&
              typeof r.floor === 'number'
          )
        ) {
          return parsed as Room[];
        }
      }
    } catch {
      // Fallback
    }
    return generateInitialRooms();
  });

  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LOGS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return [];
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SOUND);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  // UI Interactive States
  const [paintMode, setPaintMode] = useState<PaintMode>('select');
  const [statusFilter, setStatusFilter] = useState<RoomStatus | 'all'>('all');
  const [activeFloor, setActiveFloor] = useState<FloorSelection>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>([]);

  // Modals
  const [activeModalRoom, setActiveModalRoom] = useState<Room | null>(null);
  const [isLogOpen, setIsLogOpen] = useState(false);

  // Toast notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warn' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'warn' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  }, []);

  // Persist rooms
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(rooms));
    } catch {
      // ignore
    }
  }, [rooms]);

  // Persist logs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(logs.slice(0, 100)));
    } catch {
      // ignore
    }
  }, [logs]);

  // Append activity log
  const addLog = useCallback(
    (roomId: string, roomName: string, prevStatus: RoomStatus, newStatus: RoomStatus, note?: string) => {
      const newLog: ActivityLog = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        roomId,
        roomName,
        prevStatus,
        newStatus,
        note,
        timestamp: new Date().toISOString(),
      };
      setLogs((prev) => [newLog, ...prev.slice(0, 99)]);
    },
    []
  );

  // Computed Real-time Stats
  const stats = useMemo(() => calculateRoomStats(rooms), [rooms]);

  // Cinema seat click handler
  const handleRoomClick = (room: Room, event: React.MouseEvent) => {
    // Multi-selection if shift is held
    if (event.shiftKey) {
      soundFx.playClick('select');
      setSelectedRoomIds((prev) =>
        prev.includes(room.id) ? prev.filter((id) => id !== room.id) : [...prev, room.id]
      );
      return;
    }

    // Direct Quick-Paint brush modes:
    if (paintMode === 'tidak_dipakai' || paintMode === 'sedang_dipakai' || paintMode === 'sedang_diperbaiki') {
      const targetStatus = paintMode;
      if (room.status === targetStatus) {
        showToast(`${room.id} sudah berstatus ${targetStatus.replace('_', ' ')}`, 'info');
        soundFx.playClick('deselect');
        return;
      }

      const prevStatus = room.status;
      setRooms((prev) =>
        prev.map((r) =>
          r.id === room.id
            ? {
                ...r,
                status: targetStatus,
                assignedTo: targetStatus === 'tidak_dipakai' ? undefined : r.assignedTo,
                purpose: targetStatus === 'tidak_dipakai' ? undefined : r.purpose,
                lastUpdated: new Date().toISOString(),
              }
            : r
        )
      );
      soundFx.playClick('status_change');
      addLog(room.id, room.name, prevStatus, targetStatus, `Ditandai mandiri via kuas ${targetStatus}`);
      showToast(`${room.id} (${room.name}) diubah ke ${targetStatus.replace('_', ' ')}`, 'success');
      return;
    }

    // Cycle Mode:
    if (paintMode === 'cycle') {
      const nextStatus = cycleRoomStatus(room.status);
      setRooms((prev) =>
        prev.map((r) =>
          r.id === room.id
            ? {
                ...r,
                status: nextStatus,
                assignedTo: nextStatus === 'tidak_dipakai' ? undefined : r.assignedTo,
                purpose: nextStatus === 'tidak_dipakai' ? undefined : r.purpose,
                lastUpdated: new Date().toISOString(),
              }
            : r
        )
      );
      soundFx.playClick('status_change');
      addLog(room.id, room.name, room.status, nextStatus, 'Siklus cepat status');
      showToast(`${room.id} diubah ke ${nextStatus.replace('_', ' ')}`, 'info');
      return;
    }

    // Select Mode (Default Cinema seat selection):
    soundFx.playClick('select');
    setActiveModalRoom(room);
  };

  // Double click handler
  const handleRoomDoubleClick = (room: Room) => {
    soundFx.playClick('select');
    setActiveModalRoom(room);
  };

  // Single Cycle status handler (from inside detail modal)
  const handleCycleStatus = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;
    const nextStatus = cycleRoomStatus(room.status);
    setRooms((prev) =>
      prev.map((r) => (r.id === roomId ? { ...r, status: nextStatus, lastUpdated: new Date().toISOString() } : r))
    );
    soundFx.playClick('status_change');
    addLog(room.id, room.name, room.status, nextStatus, 'Ganti cepat status');
    showToast(`${room.id} diubah ke ${nextStatus.replace('_', ' ')}`, 'info');
  };

  // Save room from modal
  const handleSaveRoom = (updated: Room) => {
    const prev = rooms.find((r) => r.id === updated.id);
    setRooms((current) => current.map((r) => (r.id === updated.id ? updated : r)));
    soundFx.playClick('status_change');
    if (prev && prev.status !== updated.status) {
      addLog(
        updated.id,
        updated.name,
        prev.status,
        updated.status,
        updated.purpose || updated.assignedTo || 'Pembaruan data ruangan'
      );
    }
    showToast(`Data ${updated.id} berhasil diperbarui`, 'success');
  };

  // Bulk Apply status
  const handleBulkApplyStatus = (newStatus: RoomStatus) => {
    if (selectedRoomIds.length === 0) return;
    const updated = bulkUpdateRooms(rooms, selectedRoomIds, newStatus);
    setRooms(updated);
    soundFx.playClick('status_change');
    showToast(`${selectedRoomIds.length} ruangan ditandai sebagai ${newStatus.replace('_', ' ')}`, 'success');
    addLog(
      selectedRoomIds.join(', '),
      `${selectedRoomIds.length} Ruangan`,
      'tidak_dipakai',
      newStatus,
      'Penandaan massal mandiri'
    );
    setSelectedRoomIds([]);
  };

  // Apply scenario preset
  const handleApplyPreset = (newRooms: Room[], scenarioName: string) => {
    setRooms(newRooms);
    setSelectedRoomIds([]);
    soundFx.playClick('status_change');
    showToast(`Preset "${scenarioName}" berhasil diterapkan`, 'success');
    addLog('PRESET', scenarioName, 'tidak_dipakai', 'sedang_dipakai', 'Terapkan skenario simulasi');
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'Escape') {
        setSelectedRoomIds([]);
        setActiveModalRoom(null);
        setIsLogOpen(false);
      } else if (e.key === '1') {
        setPaintMode('tidak_dipakai');
        soundFx.playClick('select');
      } else if (e.key === '2') {
        setPaintMode('sedang_dipakai');
        soundFx.playClick('select');
      } else if (e.key === '3') {
        setPaintMode('sedang_diperbaiki');
        soundFx.playClick('select');
      } else if (e.key.toLowerCase() === 'c') {
        setPaintMode('cycle');
        soundFx.playClick('select');
      } else if (e.key.toLowerCase() === 's') {
        setPaintMode('select');
        soundFx.playClick('select');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectFloor = (floor: FloorSelection) => {
    setActiveFloor(floor);
    soundFx.playClick('select');
    showToast(
      floor === 'all'
        ? 'Menampilkan Semua Lantai (40 Ruangan)'
        : `Beralih ke Lantai ${floor} (${FLOOR_INFO[floor].roomCount} Ruangan)`,
      'info'
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 flex flex-col font-sans selection:bg-[#FFDE00] selection:text-zinc-950">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_#18181b] text-xs font-bold text-zinc-900 animate-in slide-in-from-top-4 fade-in">
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          ) : toast.type === 'warn' ? (
            <AlertCircle className="w-4 h-4 text-amber-600" />
          ) : (
            <Info className="w-4 h-4 text-sky-600" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header with 3 Reference-inspired Stats Cards & Riwayat Button */}
      <HeaderStats
        stats={stats}
        onOpenLog={() => setIsLogOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Cinema Controls & Paint Selector */}
        <CinemaControls
          paintMode={paintMode}
          onSelectPaintMode={setPaintMode}
          statusFilter={statusFilter}
          onSelectFilter={setStatusFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedRoomIds={selectedRoomIds}
          onClearSelection={() => setSelectedRoomIds([])}
          onBulkApplyStatus={handleBulkApplyStatus}
          stats={stats}
        />

        {/* Floor Switcher & Active Floor Indicator */}
        <FloorSwitcher
          activeFloor={activeFloor}
          onSelectFloor={handleSelectFloor}
          allRooms={rooms}
        />

        {/* 40 Square Rooms Cinema Grid Map */}
        <CinemaGrid
          rooms={rooms}
          selectedRoomIds={selectedRoomIds}
          activeFilter={statusFilter}
          activeFloor={activeFloor}
          searchQuery={searchQuery}
          onRoomClick={handleRoomClick}
          onRoomDoubleClick={handleRoomDoubleClick}
        />

        {/* Instructions / Legend info bottom footer */}
        <div className="p-4 rounded-2xl bg-white border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] text-xs text-zinc-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-extrabold text-zinc-900 font-mono tracking-wider">PANDUAN PENGGUNAAN:</span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded bg-emerald-500 border border-zinc-900 inline-block shadow-sm" />
              <span>Tidak Dipakai (Kosong &amp; Siap Pakai)</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded bg-sky-500 border border-zinc-900 inline-block shadow-sm" />
              <span>Sedang Dipakai (Terisi Pertemuan)</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-3 h-3 rounded bg-amber-500 border border-zinc-900 inline-block shadow-sm" />
              <span>Sedang Diperbaiki (Maintenance/AC/Proyektor)</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-600">
            <span className="bg-yellow-100 px-1.5 py-0.5 rounded border border-yellow-300 font-semibold text-zinc-800">Shift + Klik = Multi-pilih</span>
            <span>&bull;</span>
            <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200 font-semibold text-zinc-700">Pintasan: [1] [2] [3] [C] [S]</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 border-t-2 border-zinc-200 bg-white text-center text-xs text-zinc-600 font-mono">
        RuangGrid &bull; Denah Ruangan Gedung DELTA LEAD JATINANGOR (40 Ruangan) &bull; Tema Putih &amp; Streamline Pixel Yellow
      </footer>

      {/* Modals */}
      <RoomDetailModal
        room={activeModalRoom}
        isOpen={Boolean(activeModalRoom)}
        onClose={() => setActiveModalRoom(null)}
        onSave={handleSaveRoom}
        onCycleStatus={handleCycleStatus}
      />

      <ActivityLogModal
        logs={logs}
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        onClearLogs={() => setLogs([])}
      />
    </div>
  );
}
