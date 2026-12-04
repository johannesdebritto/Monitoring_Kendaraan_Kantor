"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import { UserRole } from "../hooks/useAuth";
import { downloadRiwayatCsv } from "../../lib/exportRiwayatCsv";
import DashboardHeader from "./DashboardHeader";
import RiwayatCard from "./RiwayatCard";

interface RiwayatViewProps {
  logs: LogPerjalanan[];
  role: UserRole;
  onHapus: (id: string) => void;
}

export default function RiwayatView({ logs, role, onHapus }: RiwayatViewProps) {
  const [filter, setFilter] = useState<"semua" | "selesai" | "aktif">("semua");
  const [konfirmasiId, setKonfirmasiId] = useState<string | null>(null);

  const isAtasan = role === "atasan";
  const jumlahAktif = logs.filter((item) => !item.jamSelesai).length;

  const filteredLogs = logs.filter((item) => {
    if (filter === "selesai") return Boolean(item.jamSelesai);
    if (filter === "aktif") return !item.jamSelesai;
    return true;
  });

  const handleKonfirmasi = (id: string) => {
    if (!isAtasan) return;
    onHapus(id);
    setKonfirmasiId(null);
  };

  return (
    <div className="flex flex-col pb-24 text-black">
      <DashboardHeader />

      <div className="bg-white border-b border-slate-300 px-4 py-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-extrabold">Riwayat Perjalanan</h2>
          <p className="text-xs font-medium">{logs.length} total catatan perjalanan</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300">
            {jumlahAktif} Aktif
          </span>

          {isAtasan && (
            <button
              type="button"
              disabled={filteredLogs.length === 0}
              onClick={() => downloadRiwayatCsv(filteredLogs, filter)}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white transition disabled:opacity-40"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>CSV</span>
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-slate-300">
          {(
            [
              { key: "semua", label: "Semua" },
              { key: "selesai", label: "Selesai" },
              { key: "aktif", label: "Aktif" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                filter === tab.key ? "bg-slate-900 text-white" : "hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredLogs.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-300">
            <p className="text-sm font-bold">Belum ada catatan riwayat</p>
            <p className="text-xs font-medium mt-1">
              Catatan pemakaian kendaraan akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <RiwayatCard
                key={log.id}
                log={log}
                bolehHapus={isAtasan}
                konfirmasiHapus={konfirmasiId === log.id}
                onMintaHapus={setKonfirmasiId}
                onBatalHapus={() => setKonfirmasiId(null)}
                onKonfirmasiHapus={handleKonfirmasi}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}