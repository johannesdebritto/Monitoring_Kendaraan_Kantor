"use client";

import { useState } from "react";
import { LogPerjalanan, StatusPersetujuan } from "@/app/types";
import { UserRole } from "../hooks/useAuth";

interface PerjalananCardProps {
  log: LogPerjalanan;
  role: UserRole;
  onSelesaikan: (log: LogPerjalanan) => void;
  onUbahStatus: (logId: string, status: "disetujui" | "ditolak") => void;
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

function formatTanggalJamPersetujuan(isoString?: string): string {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "";

  const hari = String(date.getDate()).padStart(2, "0");
  const bulan = String(date.getMonth() + 1).padStart(2, "0");
  const tahun = String(date.getFullYear()).slice(-2);
  const jam = String(date.getHours()).padStart(2, "0");
  const menit = String(date.getMinutes()).padStart(2, "0");

  return `Tanggal ${hari}-${bulan}-${tahun}, Jam ${jam}:${menit} WIB`;
}

function getInfoPersetujuan(status?: StatusPersetujuan) {
  switch (status) {
    case "disetujui":
      return {
        label: "Disetujui Pimpinan",
        boxClass: "bg-emerald-50 text-emerald-950 border-emerald-300",
      };
    case "ditolak":
      return {
        label: "Ditolak Pimpinan",
        boxClass: "bg-rose-50 text-rose-950 border-rose-300",
      };
    default:
      return {
        label: "Menunggu Persetujuan",
        boxClass: "bg-amber-50 text-amber-950 border-amber-300",
      };
  }
}

export default function PerjalananCard({
  log,
  role,
  onSelesaikan,
  onUbahStatus,
}: PerjalananCardProps) {
  const [waktuLokal, setWaktuLokal] = useState<string | undefined>(undefined);

  const isMobil = log.jenis === "Mobil";
  const isAtasan = role === "atasan";
  const statusPersetujuan = log.statusPersetujuan || "menunggu";
  const infoPersetujuan = getInfoPersetujuan(statusPersetujuan);

  const bolehSelesaikan = isAtasan || statusPersetujuan === "disetujui";

  const sumberWaktu = log.waktuPersetujuan || waktuLokal;
  const teksWaktuPersetujuan = formatTanggalJamPersetujuan(sumberWaktu);

  const handleKlikPersetujuan = (status: "disetujui" | "ditolak") => {
    setWaktuLokal(new Date().toISOString());
    onUbahStatus(log.id, status);
  };

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all space-y-3 text-black">
      {/* Bagian Atas: Badge Jenis, Status Aktif & Tombol Selesai */}
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isMobil
                  ? "bg-blue-100 text-blue-950 border border-blue-300"
                  : "bg-purple-100 text-purple-950 border border-purple-300"
              }`}
            >
              {log.jenis}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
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

        {bolehSelesaikan && (
          <button
            type="button"
            onClick={() => onSelesaikan(log)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-xs transition shrink-0"
          >
            Selesaikan
          </button>
        )}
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

      {/* Tanggal & Waktu Keberangkatan (di bawah Tujuan, di atas Persetujuan) */}
      <div className="flex items-center justify-between text-xs text-black bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl">
        <span className="font-semibold">
          Tanggal Berangkat : {formatTanggalDdMmYy(log.tanggalBerangkat)}
        </span>
        <span className="font-bold text-black">
          Waktu : {log.jamBerangkat} WIB
        </span>
      </div>

      {/* Tombol Aksi Pimpinan (hanya saat menunggu) */}
      {isAtasan && statusPersetujuan === "menunggu" && (
        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => handleKlikPersetujuan("disetujui")}
            className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold transition"
          >
            Setujui
          </button>
          <button
            type="button"
            onClick={() => handleKlikPersetujuan("ditolak")}
            className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs font-bold transition"
          >
            Tolak
          </button>
        </div>
      )}

      {/* Kotak Status Persetujuan & Waktu Keputusan Pimpinan di Bawah */}
      <div
        className={`px-3 py-2 rounded-xl text-xs border space-y-0.5 ${infoPersetujuan.boxClass}`}
      >
        <p className="font-bold">{infoPersetujuan.label}</p>
        {statusPersetujuan !== "menunggu" && teksWaktuPersetujuan && (
          <p className="font-medium">
            Waktu Persetujuan : {teksWaktuPersetujuan}
          </p>
        )}
      </div>
    </div>
  );
}