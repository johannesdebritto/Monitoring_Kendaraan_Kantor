"use client";

import { useState } from "react";
import { LogPerjalanan } from "@/app/types";
import PerjalananCard from "./PerjalananCard";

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
            <h1 className="text-base font-bold text-slate-900">Monitoring Armada Sugar TTS</h1>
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
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
            Tidak ada kendaraan {jenis !== "Semua" ? jenis.toLowerCase() : ""} yang sedang terpakai.
          </div>
        ) : (
          listTampil.map((log) => (
            <PerjalananCard
              key={log.id}
              log={log}
              onSelesaikan={onSelesaikan}
            />
          ))
        )}
      </div>
    </div>
  );
}