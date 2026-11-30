"use client";

import { useState, useEffect, useCallback } from "react";
import { Kendaraan, LogPerjalanan } from "./types";
import {
  getDaftarKendaraan,
  getLogPerjalanan,
  tambahLogBerangkat,
  selesaikanLogPerjalanan,
  hapusLogPerjalanan,
} from "../lib/kendaraanService"; // sesuaikan path jika folder lib ada di dalam src/
import DashboardView from "./components/DashboardView";
import RiwayatView from "./components/RiwayatView";
import FormCatat from "./components/FormatCatat";
import FormSelesai from "./components/FormatSelesai";
import BottomNavbar from "./components/BottomNavbar";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "riwayat">("dashboard");
  const [kendaraanList, setKendaraanList] = useState<Kendaraan[]>([]);
  const [logs, setLogs] = useState<LogPerjalanan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [showFormCatat, setShowFormCatat] = useState(false);
  const [logSedangDiselesaikan, setLogSedangDiselesaikan] = useState<LogPerjalanan | null>(null);

  // Fungsi muat ulang data terbaru dari Supabase
  const muatData = useCallback(async () => {
    try {
      const [dataKendaraan, dataLogs] = await Promise.all([
        getDaftarKendaraan(),
        getLogPerjalanan(),
      ]);
      setKendaraanList(dataKendaraan);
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

  const idTerpakai = new Set(logs.filter((l) => !l.jamSelesai).map((l) => l.kendaraanId));
  const kendaraanTersedia = kendaraanList.filter((k) => !idTerpakai.has(k.id));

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
    const targetLog = logs.find((item) => item.id === logId);
    if (!targetLog) return;

    try {
      await selesaikanLogPerjalanan(logId, targetLog.kendaraanId, dataSelesai);
      await muatData();
      setLogSedangDiselesaikan(null);
    } catch (error) {
      console.error("Gagal menyelesaikan perjalanan:", error);
      alert("Gagal memperbarui data selesai. Coba lagi.");
    }
  };

  const handleHapusLog = async (id: string) => {
    const targetLog = logs.find((item) => item.id === id);
    const kendaraanIdBelumSelesai =
      targetLog && !targetLog.jamSelesai ? targetLog.kendaraanId : undefined;

    try {
      await hapusLogPerjalanan(id, kendaraanIdBelumSelesai);
      await muatData();
    } catch (error) {
      console.error("Gagal menghapus catatan:", error);
      alert("Gagal menghapus data dari database.");
    }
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
        {isLoading ? (
          <div className="flex items-center justify-center h-64 text-sm text-slate-500">
            Memuat data armada...
          </div>
        ) : isDashboard ? (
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