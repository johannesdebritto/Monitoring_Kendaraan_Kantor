"use client";

import { LogPerjalanan } from "@/app/types";

interface PerjalananCardProps {
  log: LogPerjalanan;
  onSelesaikan: (log: LogPerjalanan) => void;
}

function formatTanggalDdMmYy(tanggal?: string): string {
  if (!tanggal) return "-";

  const bagian = tanggal.split("-");
  if (bagian.length === 3) {
    const [tahun, bulan, hari] = bagian;
    const duaDigitTahun = tahun.slice(-2);
    return `${hari.padStart(2, "0")}-${bulan.padStart(2, "0")}-${duaDigitTahun}`;
  }

  return tanggal;
}

export default function PerjalananCard({
  log,
  onSelesaikan,
}: PerjalananCardProps) {
  const isMobil = log.jenis === "Mobil";

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all space-y-3 text-black">
      {/* Bagian Atas: Badge Jenis, Status Aktif & Tombol Selesai */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isMobil
                  ? "bg-blue-100 text-blue-950 border border-blue-300"
                  : "bg-purple-100 text-purple-950 border border-purple-300"
              }`}
            >
              {log.jenis}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              Sedang Dipakai
            </span>
          </div>

          <div className="space-y-1 pt-1">
            <p className="text-sm font-semibold text-black">
              <span className="font-bold">Nama :</span> {log.namaKendaraan}
            </p>
            <p className="text-sm font-semibold text-black">
              <span className="font-bold">Plat Nomor :</span> {log.plat}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelesaikan(log)}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold shadow-xs transition shrink-0"
        >
          Selesaikan
        </button>
      </div>

      {/* Garis Pemisah */}
      <div className="border-t border-slate-200" />

      {/* Detail Informasi Perjalanan */}
      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
          <p className="text-[11px] text-black font-bold">Pengguna :</p>
          <p className="font-semibold text-black truncate mt-0.5">
            {log.pengguna}
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
          <p className="text-[11px] text-black font-bold">BBM Awal :</p>
          <p className="font-semibold text-black truncate mt-0.5">
            {log.bensinBerangkat}
          </p>
        </div>

        <div className="col-span-2 bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
          <p className="text-[11px] text-black font-bold">Tujuan :</p>
          <p className="font-semibold text-black mt-0.5">{log.tujuan}</p>
        </div>
      </div>

      {/* Footer Waktu Berangkat */}
      <div className="flex items-center justify-between text-xs text-black pt-0.5">
        <span className="font-semibold">
          Berangkat : {formatTanggalDdMmYy(log.tanggalBerangkat)}
        </span>
        <span className="font-bold text-black">{log.jamBerangkat} WIB</span>
      </div>
    </div>
  );
}