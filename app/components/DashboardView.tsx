"use client";

import { useState } from "react";
import { LogPerjalanan } from "@/app/types";

interface DashboardViewProps {
  logList?: LogPerjalanan[];
  onSelesaikan: (log: LogPerjalanan) => void;
}

export default function DashboardView({
  logList = [],
  onSelesaikan,
}: DashboardViewProps) {
  const [jenis, setJenis] = useState<"Semua" | "Mobil" | "Motor">("Semua");

  const logSedangTerpakai = logList.filter((l) => !l.jamSelesai);

  const listTampil = logSedangTerpakai.filter((log) => {
    return jenis === "Semua" || log.jenis === jenis;
  });

  return (
    <div className="flex flex-col pb-24">
      <div className="bg-white border-b border-slate-200/80 px-4 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-slate-900">Sedang Terpakai</h1>
            <p className="text-xs text-slate-500">
              {logSedangTerpakai.length} kendaraan aktif di perjalanan
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            {listTampil.length} Tampil
          </span>
        </div>

        <div className="flex gap-2">
          {(["Semua", "Mobil", "Motor"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setJenis(item)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                jenis === item
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-3">
        {listTampil.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
            Tidak ada kendaraan {jenis !== "Semua" ? jenis.toLowerCase() : ""} yang sedang terpakai.
          </div>
        ) : (
          listTampil.map((log) => (
            <div
              key={log.id}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 mb-1">
                    {log.jenis}
                  </span>
                  <h2 className="text-sm font-bold text-slate-900">
                    {log.namaKendaraan} —{" "}
                    <span className="font-mono text-blue-700">{log.plat}</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onSelesaikan(log)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
                >
                  Selesaikan
                </button>
              </div>

              <div className="text-xs text-slate-600 space-y-1">
                <p>
                  <span className="font-semibold text-slate-700">Pengguna:</span> {log.pengguna}
                </p>
                <p>
                  <span className="font-semibold text-slate-700">Tujuan:</span> {log.tujuan}
                </p>
                <p>
                  <span className="font-semibold text-slate-700">Berangkat:</span>{" "}
                  {log.tanggalBerangkat} pukul {log.jamBerangkat} WIB (BBM:{" "}
                  {log.bensinBerangkat})
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}