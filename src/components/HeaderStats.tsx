import React from 'react';
import { RoomStats } from '../types/room';
import { History, MapPin } from 'lucide-react';
import { StreamlinePixelLogo } from './StreamlinePixelLogo';

interface HeaderStatsProps {
  stats: RoomStats;
  onOpenLog: () => void;
}

export const HeaderStats: React.FC<HeaderStatsProps> = ({
  stats,
  onOpenLog,
}) => {
  return (
    <header className="w-full border-b-2 border-zinc-200 bg-white shadow-sm pb-6 pt-5 px-4 sm:px-6 lg:px-8">
      {/* Top Meta Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-5">
        <div className="flex items-center gap-3.5">
          {/* Streamline Pixel Yellow Icon Logo */}
          <StreamlinePixelLogo size={32} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 font-mono">
                RUANG<span className="bg-[#FFDE00] px-1 py-0.5 rounded border border-zinc-900 shadow-[1px_1px_0px_#18181b]">GRID</span>
              </h1>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#FFF9C4] text-zinc-900 border border-yellow-400 shadow-sm">
                40 RUANGAN
              </span>
              <a
                href="https://www.streamlinehq.com/icons/pixel?ref=Awwwards&utm_source=awwwards-honors&utm_medium=partner&utm_campaign=pixel-yellow&tab=all"
                target="_blank"
                rel="noreferrer"
                className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-100 text-zinc-600 border border-zinc-300 hover:text-zinc-900 hover:border-zinc-500 transition-colors"
                title="Streamline Pixel Icon Collection"
              >
                <span>STREAMLINE PIXEL</span>
              </a>
            </div>

            {/* Keterangan Lokasi Gedung */}
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FEF9C3] border-2 border-[#EAB308] text-zinc-900 text-[11px] font-mono font-bold shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-[#CA8A04] shrink-0 animate-bounce" />
                <span>
                  Saat ini Anda berada di:{' '}
                  <strong className="text-zinc-950 font-black tracking-wide underline decoration-yellow-500 decoration-2">
                    GEDUNG DELTA LEAD JATINANGOR
                  </strong>
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Global Toolbar - Riwayat in White-Yellow theme */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLog}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border-2 border-zinc-900 bg-white hover:bg-[#FEF08A] text-zinc-900 transition-all shadow-[2px_2px_0px_#18181b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            <History className="w-4 h-4 text-zinc-900" />
            <span>Riwayat Status</span>
          </button>
        </div>
      </div>

      {/* 3 Striking Metric Cards - White & Yellow Theme */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {/* Card 1: TIDAK DIPAKAI (Streamline Pixel Yellow #FFDE00) */}
        <div className="relative overflow-hidden rounded-2xl bg-[#FFDE00] border-2 border-zinc-900 p-5 text-zinc-950 shadow-[4px_4px_0px_#18181b] transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-zinc-900/80 font-mono">
                STATUS UTAMA
              </span>
              <h3 className="text-base font-black uppercase tracking-tight text-zinc-950 font-mono">
                TIDAK DIPAKAI (TERSEDIA)
              </h3>
            </div>
            <span className="rounded-lg bg-zinc-950 text-[#FFDE00] border border-zinc-900 px-2.5 py-0.5 text-xs font-mono font-bold shadow-sm">
              Siap Digunakan
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-zinc-950">
              {stats.tidakDipakai}
            </span>
            <span className="text-sm font-bold text-zinc-900 font-mono">
              / 40 Ruangan ({Math.round((stats.tidakDipakai / 40) * 100)}%)
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-zinc-900">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 border border-zinc-950 animate-pulse" />
            <span>Kapasitas ruangan kosong dan bebas digunakan</span>
          </div>
        </div>

        {/* Card 2: SEDANG DIPAKAI (Clean White with Sky & Yellow Accents) */}
        <div className="relative overflow-hidden rounded-2xl bg-white border-2 border-zinc-900 p-5 text-zinc-950 shadow-[4px_4px_0px_#18181b] transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-sky-700 font-mono">
                OKUPANSI AKTIF
              </span>
              <h3 className="text-base font-black uppercase tracking-tight text-zinc-950 font-mono">
                SEDANG DIPAKAI
              </h3>
            </div>
            <span className="rounded-lg bg-[#E0F2FE] text-sky-900 border border-sky-400 px-2.5 py-0.5 text-xs font-mono font-bold shadow-sm">
              {stats.occupancyRate}% Terisi
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-sky-600">
              {stats.sedangDipakai}
            </span>
            <span className="text-sm font-bold text-zinc-700 font-mono">
              / 40 Ruangan Aktif
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-zinc-800">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500 border border-zinc-950" />
            <span>Pertemuan, kegiatan studio, & lab berlangsung</span>
          </div>
        </div>

        {/* Card 3: SEDANG DIPERBAIKI (Amber / Safety Orange with Black & Yellow Border) */}
        <div className="relative overflow-hidden rounded-2xl bg-[#FF6B35] border-2 border-zinc-900 p-5 text-white shadow-[4px_4px_0px_#18181b] transition-transform hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-yellow-200 font-mono">
                PEMELIHARAAN
              </span>
              <h3 className="text-base font-black uppercase tracking-tight text-white font-mono">
                SEDANG DIPERBAIKI
              </h3>
            </div>
            <span className="rounded-lg bg-zinc-950 text-[#FFDE00] border border-zinc-900 px-2.5 py-0.5 text-xs font-mono font-bold shadow-sm">
              Maintenance
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tighter text-white">
              {stats.sedangDiperbaiki}
            </span>
            <span className="text-sm font-bold text-yellow-100 font-mono">
              / 40 Dalam Perbaikan
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-yellow-100">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-yellow-300 border border-zinc-950 animate-ping" />
            <span>Perbaikan fasilitas, AC, instalasi proyektor</span>
          </div>
        </div>
      </div>
    </header>
  );
};
