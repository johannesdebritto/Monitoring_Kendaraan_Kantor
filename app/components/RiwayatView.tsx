"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import { UserRole } from "../hooks/useAuth";
import DashboardHeader from "./DashboardHeader";
import RiwayatCard from "./RiwayatCard";

interface RiwayatViewProps {
  logs: LogPerjalanan[];
  role: UserRole;
  onHapus: (id: string) => void;
}

export default function RiwayatView({
  logs,
  role,
  onHapus,
}: RiwayatViewProps) {
  const [filter, setFilter] = useState<"semua" | "selesai" | "aktif">("semua");
  const [konfirmasiId, setKonfirmasiId] = useState<string | null>(null);

  const jumlahAktif = logs.filter((item) => !item.jamSelesai).length;

  const filteredLogs = logs.filter((item) => {
    if (filter === "selesai") return Boolean(item.jamSelesai);
    if (filter === "aktif") return !item.jamSelesai;
    return true;
  });

  const handleKonfirmasi = (id: string) => {
    if (role !== "atasan") return;
    onHapus(id);
    setKonfirmasiId(null);
  };

  return (
    <div className="flex flex-col pb-24 text-black">
      <DashboardHeader />

      {/* Sub-header Riwayat Perjalanan */}
      <div className="bg-white border-b border-slate-300 px-4 py-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-extrabold text-black">
            Riwayat Perjalanan
          </h2>
          <p className="text-xs font-medium text-black">
            {logs.length} total catatan perjalanan
          </p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-100 text-black border border-amber-300">
          {jumlahAktif} Aktif
        </span>
      </div>

      {/* Konten Utama */}
      <div className="p-4 space-y-4">
        {/* Filter Status Riwayat */}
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
                filter === tab.key
                  ? "bg-slate-900 text-white"
                  : "text-black hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Daftar Riwayat */}
        {filteredLogs.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-300">
            <p className="text-sm font-bold text-black">
              Belum ada catatan riwayat
            </p>
            <p className="text-xs font-medium text-black mt-1">
              Catatan pemakaian kendaraan akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <RiwayatCard
                key={log.id}
                log={log}
                bolehHapus={role === "atasan"}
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