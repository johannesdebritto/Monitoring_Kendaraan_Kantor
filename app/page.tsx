"use client";

import { useState, useEffect } from "react";
import { Kendaraan, LogPerjalanan } from "./types";
import { KENDARAAN_AWAL, LOG_AWAL } from "./data";
import DashboardView from "./components/DashboardView";
import RiwayatView from "./components/RiwayatView";
import FormCatat from "./components/FormatCatat";
import FormSelesai from "./components/FormatSelesai";
import BottomNavbar from "./components/BottomNavbar";

const STORAGE_KEY = "monitor_armada_logs_v1";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "riwayat">("dashboard");
  const [kendaraanList] = useState<Kendaraan[]>(KENDARAAN_AWAL);
  const [logs, setLogs] = useState<LogPerjalanan[]>(LOG_AWAL);
  const [isLoaded, setIsLoaded] = useState(false);

  const [showFormCatat, setShowFormCatat] = useState(false);
  const [logSedangDiselesaikan, setLogSedangDiselesaikan] = useState<LogPerjalanan | null>(null);

  useEffect(() => {
    if (!isLoaded) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) setLogs(parsed);
        }
      } catch {
        // Abaikan jika localStorage tidak tersedia
      } finally {
        setIsLoaded(true);
      }
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Abaikan jika kuota localStorage penuh
    }
  }, [logs, isLoaded]);

  const idTerpakai = new Set(logs.filter((l) => !l.jamSelesai).map((l) => l.kendaraanId));
  const kendaraanTersedia = kendaraanList.filter((k) => !idTerpakai.has(k.id));

  const handleSimpanCatat = (dataBaru: Omit<LogPerjalanan, "id">) => {
    setLogs((prev) => [{ ...dataBaru, id: `log-${Date.now()}` }, ...prev]);
    setShowFormCatat(false);
    setActiveTab("dashboard");
  };

  const handleSimpanSelesai = (
    logId: string,
    dataSelesai: {
      tanggalSelesai: string;
      jamSelesai: string;
      bensinSelesai: string;
    }
  ) => {
    setLogs((prev) =>
      prev.map((item) => (item.id === logId ? { ...item, ...dataSelesai } : item))
    );
    setLogSedangDiselesaikan(null);
  };

  const handleHapusLog = (id: string) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const isDashboard = activeTab === "dashboard";

  return (
    <div className="min-h-screen flex flex-col pb-24">
      {!isDashboard && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-slate-900">Riwayat Perjalanan</h1>
            <p className="text-xs text-slate-500">{logs.length} total catatan perjalanan</p>
          </div>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
            {kendaraanList.length} Unit
          </span>
        </header>
      )}

      <main className={isDashboard ? "flex-1" : "flex-1 p-4"}>
        {isDashboard ? (
          <DashboardView
            kendaraanList={kendaraanList}
            logList={logs}
            onSelesaikan={setLogSedangDiselesaikan}
          />
        ) : (
          <RiwayatView logs={logs} onHapus={handleHapusLog} />
        )}
      </main>

      {showFormCatat && (
        <FormCatat
          kendaraanTersedia={kendaraanTersedia}
          selectedKendaraan={null}
          onClose={() => setShowFormCatat(false)}
          onSimpan={handleSimpanCatat}
        />
      )}

      {logSedangDiselesaikan && (
        <FormSelesai
          log={logSedangDiselesaikan}
          onClose={() => setLogSedangDiselesaikan(null)}
          onSimpanSelesai={handleSimpanSelesai}
        />
      )}

      <BottomNavbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onOpenCatat={() => setShowFormCatat(true)}
      />
    </div>
  );
}