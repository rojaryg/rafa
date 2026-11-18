import { Room, RoomStatus, RoomStats, FloorSelection } from '../types/room';

export interface StatusConfig {
  label: string;
  badgeLabel: string;
  description: string;
  colorName: string;
  bgSolid: string;
  textSolid: string;
  bgLight: string;
  borderLight: string;
  textColor: string;
  dotColor: string;
  badgeBg: string;
}

export const STATUS_CONFIG: Record<RoomStatus, StatusConfig> = {
  tidak_dipakai: {
    label: 'Tidak Dipakai',
    badgeLabel: 'Tersedia',
    description: 'Ruangan kosong, bersih, dan siap digunakan.',
    colorName: 'emerald',
    bgSolid: 'bg-emerald-500',
    textSolid: 'text-white',
    bgLight: 'bg-emerald-50',
    borderLight: 'border-emerald-300 hover:border-emerald-500',
    textColor: 'text-emerald-700',
    dotColor: 'bg-emerald-500',
    badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  sedang_dipakai: {
    label: 'Sedang Dipakai',
    badgeLabel: 'Terisi',
    description: 'Ruangan sedang aktif digunakan oleh pengguna / tim.',
    colorName: 'sky',
    bgSolid: 'bg-sky-500',
    textSolid: 'text-white',
    bgLight: 'bg-sky-50',
    borderLight: 'border-sky-300 hover:border-sky-500',
    textColor: 'text-sky-700',
    dotColor: 'bg-sky-500',
    badgeBg: 'bg-sky-100 text-sky-800 border-sky-300',
  },
  sedang_diperbaiki: {
    label: 'Sedang Diperbaiki',
    badgeLabel: 'Maintenance',
    description: 'Ruangan dalam perbaikan sarana, AC, atau renovasi.',
    colorName: 'amber',
    bgSolid: 'bg-amber-500',
    textSolid: 'text-white',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-300 hover:border-amber-500',
    textColor: 'text-amber-800',
    dotColor: 'bg-amber-500',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
  },
};

export const FLOOR_INFO: Record<1 | 2 | 3, { name: string; subtitle: string; roomCount: number; codePrefix: string }> = {
  1: {
    name: 'LANTAI 1',
    subtitle: 'Delta B & Fasilitas Organisasi / Mahasiswa',
    roomCount: 16,
    codePrefix: 'Delta B',
  },
  2: {
    name: 'LANTAI 2',
    subtitle: 'Delta G & Layanan Akademik / Auditoria',
    roomCount: 14,
    codePrefix: 'Delta G',
  },
  3: {
    name: 'LANTAI 3',
    subtitle: 'Delta 1 & Laboratorium Komputer / Riset',
    roomCount: 10,
    codePrefix: 'Delta 1',
  },
};

// 40 rooms specification matching user reference document
const RAW_ROOM_SPECS: Array<{
  floor: 1 | 2 | 3;
  code: string;
  functionName: string;
  type: string;
  capacity: number;
  initialStatus?: RoomStatus;
  assignedTo?: string;
  purpose?: string;
}> = [
  // LANTAI 1 (16 Ruangan: 01 to 16)
  { floor: 1, code: 'Delta B.06', functionName: 'Student Organization Office', type: 'Office', capacity: 10 },
  { floor: 1, code: 'Delta B.07', functionName: 'Student Organization Office', type: 'Office', capacity: 10, initialStatus: 'sedang_dipakai', assignedTo: 'BEM Mahasiswa', purpose: 'Rapat Program Kerja' },
  { floor: 1, code: 'Delta B.08', functionName: 'Student Organization Office', type: 'Office', capacity: 10 },
  { floor: 1, code: 'Delta B.09', functionName: 'Student Organization Office', type: 'Office', capacity: 10 },
  { floor: 1, code: 'Delta B.10', functionName: 'Lobby + Hall', type: 'Hall', capacity: 50 },
  { floor: 1, code: 'Delta B.11', functionName: 'Panel Room', type: 'Utility', capacity: 4 },
  { floor: 1, code: 'Delta B.12', functionName: 'Hall', type: 'Hall', capacity: 30 },
  { floor: 1, code: 'Delta B.17', functionName: 'Security Post', type: 'Security', capacity: 4, initialStatus: 'sedang_dipakai', assignedTo: 'Regu Keamanan Delta', purpose: 'Piket Pos Jaga 24 Jam' },
  { floor: 1, code: 'Delta B.01', functionName: 'Theater Room', type: 'Theater', capacity: 40, initialStatus: 'sedang_dipakai', assignedTo: 'UKM Sinema', purpose: 'Pemutaran Film & Diskusi' },
  { floor: 1, code: 'Delta B.02', functionName: "Student's Lounge", type: 'Lounge', capacity: 25 },
  { floor: 1, code: 'Delta B.03', functionName: 'Training Room', type: 'Training', capacity: 20 },
  { floor: 1, code: 'Delta B.04', functionName: 'Student Organization Office', type: 'Office', capacity: 10 },
  { floor: 1, code: 'Delta B.05', functionName: 'Student Organization Office', type: 'Office', capacity: 10 },
  { floor: 1, code: 'Delta B.13', functionName: 'Hall', type: 'Hall', capacity: 30, initialStatus: 'sedang_diperbaiki', purpose: 'Perbaikan Instalasi Lampu & Saklar', assignedTo: 'Tim Sarpras' },
  { floor: 1, code: 'Delta B.14', functionName: 'Hall', type: 'Hall', capacity: 30 },
  { floor: 1, code: 'Delta 00', functionName: 'Parkir Kendaraan Motor Delta', type: 'Parking Area', capacity: 100 },

  // LANTAI 2 (14 Ruangan: 17 to 30)
  { floor: 2, code: 'Delta G.07', functionName: 'Office of International Affairs', type: 'Office', capacity: 12 },
  { floor: 2, code: 'Delta G.06', functionName: 'Warehouse', type: 'Storage', capacity: 6 },
  { floor: 2, code: 'Delta G.05', functionName: 'Medical Emergency & Counselling Room', type: 'Medical', capacity: 6 },
  { floor: 2, code: 'Delta G.04', functionName: 'Investment Gallery Room', type: 'Finance Lab', capacity: 16 },
  { floor: 2, code: 'Delta G.03', functionName: 'Academic Services Office', type: 'Administration', capacity: 15, initialStatus: 'sedang_dipakai', assignedTo: 'Layanan Akademik', purpose: 'Pelayanan Legalisir & KRS' },
  { floor: 2, code: 'Delta G.02', functionName: 'Academic Administration', type: 'Administration', capacity: 15 },
  { floor: 2, code: 'Delta G.01', functionName: 'Auditorium', type: 'Auditorium', capacity: 120, initialStatus: 'sedang_dipakai', assignedTo: 'Panitia Seminar Nasional', purpose: 'Seminar Publikasi Ilmiah' },
  { floor: 2, code: 'Delta G.01', functionName: 'Discussion Room 1', type: 'Discussion', capacity: 8 },
  { floor: 2, code: 'Delta G.01', functionName: 'Discussion Room 2', type: 'Discussion', capacity: 8 },
  { floor: 2, code: 'Delta G.01', functionName: 'Learning Space 1', type: 'Study', capacity: 12 },
  { floor: 2, code: 'Delta G.01', functionName: 'Learning Space 2', type: 'Study', capacity: 12 },
  { floor: 2, code: 'Delta G.01', functionName: 'Learning Space 3', type: 'Study', capacity: 12 },
  { floor: 2, code: 'Delta G.01', functionName: 'Lounge Internasional', type: 'Lounge', capacity: 20 },
  { floor: 2, code: 'Delta G.01', functionName: 'Multi Religion', type: 'Prayer Room', capacity: 30 },

  // LANTAI 3 (10 Ruangan: 31 to 40)
  { floor: 3, code: 'Delta 1.05', functionName: 'Creation Lab 2 (Creative & Innovation)', type: 'Lab', capacity: 24 },
  { floor: 3, code: 'Delta 1.04', functionName: 'Warehouse', type: 'Storage', capacity: 6 },
  { floor: 3, code: 'Delta 1.03', functionName: 'Creation Lab 1 (Creative & Innovation)', type: 'Lab', capacity: 24 },
  { floor: 3, code: 'Delta 1.02', functionName: 'Computer Lab', type: 'Computer Lab', capacity: 32, initialStatus: 'sedang_dipakai', assignedTo: 'Praktikum Pemrograman Web', purpose: 'Kelas Praktikum IF-A' },
  { floor: 3, code: 'Delta 1.01', functionName: 'Computer Lab', type: 'Computer Lab', capacity: 32 },
  { floor: 3, code: 'Delta 1.06', functionName: 'Computer Lab', type: 'Computer Lab', capacity: 32, initialStatus: 'sedang_diperbaiki', purpose: 'Upgrade RAM & Perbaikan LAN', assignedTo: 'Teknisi Lab' },
  { floor: 3, code: 'Delta 1.07', functionName: 'Lecture Room', type: 'Classroom', capacity: 40 },
  { floor: 3, code: 'Delta 1.08', functionName: 'Lecturer Assistant Room', type: 'Office', capacity: 10 },
  { floor: 3, code: 'Delta 1.09', functionName: 'Hall', type: 'Hall', capacity: 20 },
  { floor: 3, code: 'Delta 1.10', functionName: 'Hall', type: 'Hall', capacity: 20 },
];

/**
 * Generate 40 rooms sorted by floors:
 * Lantai 1: 16 rooms (01 to 16)
 * Lantai 2: 14 rooms (17 to 30)
 * Lantai 3: 10 rooms (31 to 40)
 * Total: exactly 40 rooms
 */
export function generateInitialRooms(): Room[] {
  const now = new Date().toISOString();

  return RAW_ROOM_SPECS.map((spec, index) => {
    const num = index + 1;
    const id = num < 10 ? `0${num}` : `${num}`;

    // Compute row and col within whole set or floor
    const row = Math.floor(index / 8) + 1;
    const col = (index % 8) + 1;

    return {
      id,
      name: `Ruang ${id}`,
      code: spec.code,
      functionName: spec.functionName,
      floor: spec.floor,
      row,
      col,
      status: spec.initialStatus || 'tidak_dipakai',
      capacity: spec.capacity,
      type: spec.type,
      assignedTo: spec.assignedTo,
      purpose: spec.purpose,
      lastUpdated: now,
    };
  });
}

/**
 * Filter rooms by floor
 */
export function getRoomsByFloor(rooms: Room[], floor: FloorSelection): Room[] {
  if (floor === 'all') return rooms;
  return rooms.filter((r) => r.floor === floor);
}

/**
 * Compute stats for a given set of rooms
 */
export function calculateRoomStats(rooms: Room[]): RoomStats {
  const total = rooms.length;
  let tidakDipakai = 0;
  let sedangDipakai = 0;
  let sedangDiperbaiki = 0;

  for (const r of rooms) {
    if (r.status === 'tidak_dipakai') tidakDipakai++;
    else if (r.status === 'sedang_dipakai') sedangDipakai++;
    else if (r.status === 'sedang_diperbaiki') sedangDiperbaiki++;
  }

  const occupancyRate = total > 0 ? Math.round((sedangDipakai / total) * 100) : 0;

  return {
    total,
    tidakDipakai,
    sedangDipakai,
    sedangDiperbaiki,
    occupancyRate,
  };
}

/**
 * Cycle room status
 */
export function cycleRoomStatus(current: RoomStatus): RoomStatus {
  switch (current) {
    case 'tidak_dipakai':
      return 'sedang_dipakai';
    case 'sedang_dipakai':
      return 'sedang_diperbaiki';
    case 'sedang_diperbaiki':
      return 'tidak_dipakai';
  }
}

/**
 * Bulk update selected room IDs to a new status
 */
export function bulkUpdateRooms(
  rooms: Room[],
  targetIds: string[],
  newStatus: RoomStatus,
  details?: Partial<Pick<Room, 'assignedTo' | 'purpose' | 'startTime' | 'endTime'>>
): Room[] {
  const targetSet = new Set(targetIds);
  const now = new Date().toISOString();

  return rooms.map((room) => {
    if (!targetSet.has(room.id)) return room;

    return {
      ...room,
      status: newStatus,
      lastUpdated: now,
      assignedTo: newStatus === 'tidak_dipakai' ? undefined : (details?.assignedTo ?? room.assignedTo),
      purpose: newStatus === 'tidak_dipakai' ? undefined : (details?.purpose ?? room.purpose),
      startTime: newStatus === 'tidak_dipakai' ? undefined : (details?.startTime ?? room.startTime),
      endTime: newStatus === 'tidak_dipakai' ? undefined : (details?.endTime ?? room.endTime),
    };
  });
}

/**
 * Filter rooms by status, search, and floor
 */
export function filterRooms(
  rooms: Room[],
  statusFilter: RoomStatus | 'all',
  searchQuery: string,
  floorFilter: FloorSelection = 'all'
): Room[] {
  const q = searchQuery.trim().toLowerCase();

  return rooms.filter((room) => {
    if (floorFilter !== 'all' && room.floor !== floorFilter) {
      return false;
    }
    if (statusFilter !== 'all' && room.status !== statusFilter) {
      return false;
    }
    if (!q) return true;

    return (
      room.id.toLowerCase().includes(q) ||
      room.name.toLowerCase().includes(q) ||
      room.code.toLowerCase().includes(q) ||
      room.functionName.toLowerCase().includes(q) ||
      room.type.toLowerCase().includes(q) ||
      (room.assignedTo && room.assignedTo.toLowerCase().includes(q)) ||
      (room.purpose && room.purpose.toLowerCase().includes(q))
    );
  });
}
