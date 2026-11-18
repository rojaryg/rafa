import React, { useState, useEffect } from 'react';
import { Room, RoomStatus } from '../types/room';
import { STATUS_CONFIG } from '../utils/roomLogic';
import {
  X,
  CheckCircle2,
  Users,
  Wrench,
  Clock,
  User,
  FileText,
  Calendar,
  Save,
  RotateCw,
} from 'lucide-react';

interface RoomDetailModalProps {
  room: Room | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedRoom: Room) => void;
  onCycleStatus: (roomId: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  isOpen,
  onClose,
  onSave,
  onCycleStatus,
}) => {
  const [status, setStatus] = useState<RoomStatus>(room?.status ?? 'tidak_dipakai');
  const [assignedTo, setAssignedTo] = useState(room?.assignedTo || '');
  const [purpose, setPurpose] = useState(room?.purpose || '');
  const [startTime, setStartTime] = useState(room?.startTime || '');
  const [endTime, setEndTime] = useState(room?.endTime || '');
  const [type, setType] = useState(room?.type ?? 'Meeting Room');
  const [capacity, setCapacity] = useState(room?.capacity ?? 10);

  // Sync state when room changes
  useEffect(() => {
    if (room) {
      setStatus(room.status);
      setAssignedTo(room.assignedTo || '');
      setPurpose(room.purpose || '');
      setStartTime(room.startTime || '');
      setEndTime(room.endTime || '');
      setType(room.type);
      setCapacity(room.capacity);
    }
  }, [room]);

  if (!isOpen || !room) return null;

  const handleSave = () => {
    onSave({
      ...room,
      status,
      assignedTo: status === 'tidak_dipakai' ? undefined : assignedTo.trim() || undefined,
      purpose: status === 'tidak_dipakai' ? undefined : purpose.trim() || undefined,
      startTime: status === 'tidak_dipakai' ? undefined : startTime.trim() || undefined,
      endTime: status === 'tidak_dipakai' ? undefined : endTime.trim() || undefined,
      type,
      capacity,
      lastUpdated: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-room-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-in fade-in"
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-white border-3 border-zinc-900 shadow-[6px_6px_0px_#18181b] p-6 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b-2 border-zinc-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFDE00] border-2 border-zinc-900 flex items-center justify-center font-mono text-xl font-black text-zinc-950 shadow-[2px_2px_0px_#18181b]">
              {room.id}
            </div>
            <div>
              <h2 id="modal-room-title" className="text-lg font-black text-zinc-900 flex items-center gap-2">
                <span>{room.name}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#FFDE00] text-zinc-950 border border-zinc-900 font-mono font-bold">
                  {room.code || `Ruang ${room.id}`}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-700 font-mono font-medium">
                  Lantai {room.floor || 1}
                </span>
              </h2>
              <p className="text-xs text-zinc-700 font-bold mt-0.5">
                {room.functionName || room.name}
              </p>
              <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
                Kapasitas {room.capacity} Orang &bull; {room.type}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Tutup Dialog"
            className="p-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-600 hover:text-zinc-950 border border-zinc-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Status Selection Buttons */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-zinc-800 mb-2 font-mono">
              Pilih Status Ruangan
            </label>
            <div className="grid grid-cols-3 gap-2">
              {/* Option 1: Tidak Dipakai */}
              <button
                type="button"
                onClick={() => setStatus('tidak_dipakai')}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all text-center ${
                  status === 'tidak_dipakai'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 shadow-[3px_3px_0px_#059669] font-bold'
                    : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">Tidak Dipakai</span>
                <span className="text-[10px] text-zinc-500 font-medium">Tersedia</span>
              </button>

              {/* Option 2: Sedang Dipakai */}
              <button
                type="button"
                onClick={() => setStatus('sedang_dipakai')}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all text-center ${
                  status === 'sedang_dipakai'
                    ? 'bg-sky-50 border-sky-600 text-sky-900 shadow-[3px_3px_0px_#0284c7] font-bold'
                    : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400'
                }`}
              >
                <Users className="w-5 h-5 text-sky-600" />
                <span className="text-xs font-bold">Sedang Dipakai</span>
                <span className="text-[10px] text-zinc-500 font-medium">Terisi Pertemuan</span>
              </button>

              {/* Option 3: Sedang Diperbaiki */}
              <button
                type="button"
                onClick={() => setStatus('sedang_diperbaiki')}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all text-center ${
                  status === 'sedang_diperbaiki'
                    ? 'bg-amber-50 border-amber-600 text-amber-900 shadow-[3px_3px_0px_#d97706] font-bold'
                    : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-400'
                }`}
              >
                <Wrench className="w-5 h-5 text-amber-600" />
                <span className="text-xs font-bold">Sedang Diperbaiki</span>
                <span className="text-[10px] text-zinc-500 font-medium">Maintenance</span>
              </button>
            </div>
            <p className="text-[11px] text-zinc-600 mt-2 font-medium">
              {STATUS_CONFIG[status].description}
            </p>
          </div>

          {/* Conditional Fields if "Sedang Dipakai" */}
          {status === 'sedang_dipakai' && (
            <div className="p-4 rounded-2xl bg-sky-50/80 border-2 border-sky-200 space-y-3 animate-in fade-in">
              <div className="flex items-center gap-2 text-sky-900 text-xs font-extrabold font-mono">
                <Users className="w-4 h-4 text-sky-600" />
                <span>INFORMASI PEMINJAM / PENGGUNA</span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                  Nama Pemakai / Tim
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    placeholder="Contoh: Budi Santoso / Tim Marketing"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                  Keperluan / Agenda
                </label>
                <div className="relative">
                  <FileText className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="Contoh: Diskusi Sprint Review Q3"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                    Jam Mulai
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                    Estimasi Selesai
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Conditional Fields if "Sedang Diperbaiki" */}
          {status === 'sedang_diperbaiki' && (
            <div className="p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-200 space-y-3 animate-in fade-in">
              <div className="flex items-center gap-2 text-amber-900 text-xs font-extrabold font-mono">
                <Wrench className="w-4 h-4 text-amber-600" />
                <span>INFORMASI PERBAIKAN / SERVIS</span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                  Uraian Kerusakan / Masalah
                </label>
                <div className="relative">
                  <FileText className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    placeholder="Contoh: AC bocor / Proyektor tidak menyala / Pembersihan karpet"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-800 mb-1">
                  Teknisi / Penanggung Jawab
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    placeholder="Contoh: Tim Sarpras Internal / Vendor AC"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border-2 border-zinc-300 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-zinc-200">
            <button
              type="button"
              onClick={() => {
                onCycleStatus(room.id);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-zinc-800 hover:bg-zinc-100 border-2 border-zinc-900 shadow-[2px_2px_0px_#18181b] transition-all"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Ganti Cepat</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-zinc-700 hover:bg-zinc-100 border border-zinc-300 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-black bg-[#FFDE00] hover:bg-[#FACC15] text-zinc-950 border-2 border-zinc-900 shadow-[3px_3px_0px_#18181b] transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#18181b]"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
