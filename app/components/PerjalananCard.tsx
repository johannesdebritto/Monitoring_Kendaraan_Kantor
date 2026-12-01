"use client";

import { LogPerjalanan } from "@/app/types";

interface PerjalananCardProps {
  log: LogPerjalanan;
  onSelesaikan: (log: LogPerjalanan) => void;
}

export default function PerjalananCard({
  log,
  onSelesaikan,
}: PerjalananCardProps) {
  const isMobil = log.jenis === "Mobil";

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all space-y-3">
      {/* Bagian Atas: Badge Jenis, Status Aktif & Tombol Selesai */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                isMobil
                  ? "bg-blue-50 text-blue-700 border border-blue-200/70"
                  : "bg-purple-50 text-purple-700 border border-purple-200/70"
              }`}
            >
              {log.jenis}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Sedang Dipakai
            </span>
          </div>

          <h2 className="text-base font-bold text-slate-900 leading-snug pt-0.5">
            {log.namaKendaraan}
          </h2>
          <p className="inline-block font-mono text-xs font-semibold tracking-wider bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md border border-slate-200">
            {log.plat}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelesaikan(log)}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-semibold shadow-xs transition shrink-0"
        >
          Selesaikan
        </button>
      </div>

      {/* Garis Pemisah */}
      <div className="border-t border-slate-100" />

      {/* Detail Informasi Perjalanan */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="bg-slate-50/80 p-2.5 rounded-xl">
          <p className="text-[11px] text-slate-400 font-medium">Pengguna</p>
          <p className="font-semibold text-slate-800 truncate mt-0.5">
            {log.pengguna}
          </p>
        </div>

        <div className="bg-slate-50/80 p-2.5 rounded-xl">
          <p className="text-[11px] text-slate-400 font-medium">BBM Awal</p>
          <p className="font-semibold text-slate-800 truncate mt-0.5">
            {log.bensinBerangkat}
          </p>
        </div>

        <div className="col-span-2 bg-slate-50/80 p-2.5 rounded-xl">
          <p className="text-[11px] text-slate-400 font-medium">Tujuan</p>
          <p className="font-semibold text-slate-800 mt-0.5">{log.tujuan}</p>
        </div>
      </div>

      {/* Footer Waktu Berangkat */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
        <span>Berangkat: {log.tanggalBerangkat}</span>
        <span className="font-semibold text-slate-700">
          {log.jamBerangkat} WIB
        </span>
      </div>
    </div>
  );
}