"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import RiwayatCard from "./RiwayatCard";

interface RiwayatViewProps {
  logs: LogPerjalanan[];
  onHapus: (id: string) => void;
}

export default function RiwayatView({ logs, onHapus }: RiwayatViewProps) {
  const [filter, setFilter] = useState<"semua" | "selesai" | "aktif">("semua");
  const [konfirmasiId, setKonfirmasiId] = useState<string | null>(null);

  const filteredLogs = logs.filter((item) => {
    if (filter === "selesai") return Boolean(item.jamSelesai);
    if (filter === "aktif") return !item.jamSelesai;
    return true;
  });

  const handleKonfirmasi = (id: string) => {
    onHapus(id);
    setKonfirmasiId(null);
  };

  return (
    <div className="space-y-4">
      {/* Filter Status Riwayat */}
      <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
        {(
          [
            { key: "semua", label: "Semua" },
            { key: "selesai", label: "Selesai" },
            { key: "aktif", label: "Terpakai" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition ${
              filter === tab.key
                ? "bg-blue-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Daftar Riwayat */}
      {filteredLogs.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 shadow-xs">
          <p className="text-sm font-semibold text-slate-700">
            Belum ada catatan riwayat
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Catatan pemakaian kendaraan akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <RiwayatCard
              key={log.id}
              log={log}
              konfirmasiHapus={konfirmasiId === log.id}
              onMintaHapus={setKonfirmasiId}
              onBatalHapus={() => setKonfirmasiId(null)}
              onKonfirmasiHapus={handleKonfirmasi}
            />
          ))}
        </div>
      )}
    </div>
  );
}