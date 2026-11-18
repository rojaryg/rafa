export type RoomStatus = 'tidak_dipakai' | 'sedang_dipakai' | 'sedang_diperbaiki';

export interface Room {
  id: string; // e.g. "01", "02", "40" (tanpa alphabet)
  name: string; // e.g. "Ruang 01", "Delta B.06"
  code: string; // e.g. "Delta B.06", "Delta G.01", "Delta 1.05"
  functionName: string; // e.g. "Student Organization Office", "Auditorium", "Computer Lab"
  floor: 1 | 2 | 3; // Lantai 1, 2, atau 3
  row: number;
  col: number;
  status: RoomStatus;
  capacity: number;
  type: string;
  assignedTo?: string; // Nama pemakai / penanggung jawab
  purpose?: string; // Keperluan / catatan kerusakan
  startTime?: string;
  endTime?: string;
  lastUpdated: string; // ISO string
}

export interface RoomStats {
  total: number;
  tidakDipakai: number;
  sedangDipakai: number;
  sedangDiperbaiki: number;
  occupancyRate: number; // in percent
}

export interface ActivityLog {
  id: string;
  roomId: string;
  roomName: string;
  prevStatus: RoomStatus;
  newStatus: RoomStatus;
  note?: string;
  timestamp: string;
}

export type PaintMode = 'select' | 'cycle' | 'tidak_dipakai' | 'sedang_dipakai' | 'sedang_diperbaiki';
export type FloorSelection = 'all' | 1 | 2 | 3;
