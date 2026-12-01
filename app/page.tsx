"use client";

import { useState, useEffect, useCallback } from "react";
import { LogPerjalanan } from "./types";
import {
  getLogPerjalanan,
  tambahLogBerangkat,
  selesaikanLogPerjalanan,
  hapusLogPerjalanan,
} from "../lib/kendaraanService";
import DashboardView from "./components/DashboardView";
import RiwayatView from "./components/RiwayatView";
import FormCatat from "./components/FormatCatat";
import FormSelesai from "./components/FormatSelesai";
import BottomNavbar from "./components/BottomNavbar";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "riwayat">("dashboard");
  const [logs, setLogs] = useState<LogPerjalanan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [showFormCatat, setShowFormCatat] = useState(false);
  const [logSedangDiselesaikan, setLogSedangDiselesaikan] = useState<LogPerjalanan | null>(null);

  const muatData = useCallback(async () => {
    try {
      const dataLogs = await getLogPerjalanan();
      setLogs(dataLogs);
    } catch (error) {
      console.error("Gagal memuat data dari Supabase:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    muatData();
  }, [muatData]);

  const handleSimpanCatat = async (dataBaru: Omit<LogPerjalanan, "id">) => {
    try {
      await tambahLogBerangkat(dataBaru);
      await muatData();
      setShowFormCatat(false);
      setActiveTab("dashboard");
    } catch (error) {
      console.error("Gagal menyimpan catatan berangkat:", error);
      alert("Gagal menyimpan data ke database. Coba lagi.");
    }
  };

  const handleSimpanSelesai = async (
    logId: string,
    dataSelesai: {
      tanggalSelesai: string;
      jamSelesai: string;
      bensinSelesai: string;
    }
  ) => {
    try {
      await selesaikanLogPerjalanan(logId, dataSelesai);
      await muatData();
      setLogSedangDiselesaikan(null);
    } catch (error) {
      console.error("Gagal menyelesaikan perjalanan:", error);
      alert("Gagal memperbarui data selesai. Coba lagi.");
    }
  };

  const handleHapusLog = async (id: string) => {
    try {
      await hapusLogPerjalanan(id);
      await muatData();
    } catch (error) {
      console.error("Gagal menghapus catatan:", error);
      alert("Gagal menghapus data dari database.");
    }
  };

  const isDashboard = activeTab === "dashboard";
  const jumlahAktif = logs.filter((l) => !l.jamSelesai).length;

  return (
    <div className="min-h-screen flex flex-col pb-24">
      {!isDashboard && (
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-slate-900">Riwayat Perjalanan</h1>
            <p className="text-xs text-slate-500">{logs.length} total catatan perjalanan</p>
          </div>

          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
            {jumlahAktif} Aktif
          </span>
        </header>
      )}

      <main className={isDashboard ? "flex-1" : "flex-1 p-4"}>
        {isLoading ? (
          <div className="flex items-center justify-center h-64 text-sm text-slate-500">
            Memuat data perjalanan...
          </div>
        ) : isDashboard ? (
          <DashboardView
            logList={logs}
            onSelesaikan={setLogSedangDiselesaikan}
          />
        ) : (
          <RiwayatView logs={logs} onHapus={handleHapusLog} />
        )}
      </main>

      {showFormCatat && (
        <FormCatat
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