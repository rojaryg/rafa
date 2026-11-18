import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateInitialRooms,
  calculateRoomStats,
  cycleRoomStatus,
  bulkUpdateRooms,
  filterRooms,
  getRoomsByFloor,
} from './roomLogic';
import { Room } from '../types/room';

test('generateInitialRooms creates 40 rooms sorted by 3 floors', () => {
  const rooms = generateInitialRooms();
  assert.equal(rooms.length, 40, 'Total rooms must be exactly 40');

  // Verify unique numeric IDs without alphabet
  const idSet = new Set(rooms.map(r => r.id));
  assert.equal(idSet.size, 40, 'All 40 room IDs must be unique');

  for (const r of rooms) {
    assert.match(r.id, /^\d{2}$/, `Room ID ${r.id} must be 2 digits`);
  }

  // Floor distribution check
  const floor1 = getRoomsByFloor(rooms, 1);
  const floor2 = getRoomsByFloor(rooms, 2);
  const floor3 = getRoomsByFloor(rooms, 3);
  const allFloors = getRoomsByFloor(rooms, 'all');

  assert.equal(floor1.length, 16, 'Lantai 1 must have 16 rooms');
  assert.equal(floor2.length, 14, 'Lantai 2 must have 14 rooms');
  assert.equal(floor3.length, 10, 'Lantai 3 must have 10 rooms');
  assert.equal(allFloors.length, 40, 'All floors must total 40 rooms');

  // Verify codes and names match
  assert.equal(floor1[0].code, 'Delta B.06');
  assert.equal(floor2[0].code, 'Delta G.07');
  assert.equal(floor3[0].code, 'Delta 1.05');
});

test('calculateRoomStats returns accurate counts and occupancy percentage', () => {
  const mockRooms: Room[] = [
    { id: '01', name: 'R1', code: 'D1', functionName: 'Office', floor: 1, row: 1, col: 1, status: 'tidak_dipakai', capacity: 10, type: 'Office', lastUpdated: '' },
    { id: '02', name: 'R2', code: 'D2', functionName: 'Office', floor: 1, row: 1, col: 2, status: 'tidak_dipakai', capacity: 10, type: 'Office', lastUpdated: '' },
    { id: '03', name: 'R3', code: 'D3', functionName: 'Lab', floor: 2, row: 1, col: 3, status: 'sedang_dipakai', capacity: 10, type: 'Lab', lastUpdated: '' },
    { id: '04', name: 'R4', code: 'D4', functionName: 'Hall', floor: 3, row: 1, col: 4, status: 'sedang_diperbaiki', capacity: 10, type: 'Hall', lastUpdated: '' },
  ];

  const stats = calculateRoomStats(mockRooms);
  assert.equal(stats.total, 4);
  assert.equal(stats.tidakDipakai, 2);
  assert.equal(stats.sedangDipakai, 1);
  assert.equal(stats.sedangDiperbaiki, 1);
  assert.equal(stats.occupancyRate, 25); // 1 / 4 = 25%
});

test('cycleRoomStatus cycles through states correctly', () => {
  assert.equal(cycleRoomStatus('tidak_dipakai'), 'sedang_dipakai');
  assert.equal(cycleRoomStatus('sedang_dipakai'), 'sedang_diperbaiki');
  assert.equal(cycleRoomStatus('sedang_diperbaiki'), 'tidak_dipakai');
});

test('bulkUpdateRooms modifies only target room IDs', () => {
  const initial = generateInitialRooms();
  const targetIds = ['01', '03'];

  const updated = bulkUpdateRooms(initial, targetIds, 'sedang_dipakai', {
    assignedTo: 'Testing User',
    purpose: 'Unit Testing',
  });

  const r01 = updated.find(r => r.id === '01')!;
  const r02 = updated.find(r => r.id === '02')!;
  const r03 = updated.find(r => r.id === '03')!;

  assert.equal(r01.status, 'sedang_dipakai');
  assert.equal(r01.assignedTo, 'Testing User');
  assert.equal(r03.status, 'sedang_dipakai');
  assert.equal(r03.assignedTo, 'Testing User');
  assert.equal(r02.id, '02');
});

test('filterRooms filters by floor and query', () => {
  const rooms = generateInitialRooms();

  const floor1Rooms = filterRooms(rooms, 'all', '', 1);
  assert.equal(floor1Rooms.length, 16);

  const searchAuditorium = filterRooms(rooms, 'all', 'Auditorium', 'all');
  assert.equal(searchAuditorium.length, 1);
  assert.equal(searchAuditorium[0].code, 'Delta G.01');
  assert.equal(searchAuditorium[0].floor, 2);
});
