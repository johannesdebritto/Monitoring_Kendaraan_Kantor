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
  const [logSelesai, setLogSelesai] = useState<LogPerjalanan | null>(null);

  useEffect(() => {
    const savedTab = sessionStorage.getItem("activeTab");
    if (savedTab === "dashboard" || savedTab === "riwayat") {
      setActiveTab(savedTab);
    }
  }, []);

  const gantiTab = (tab: "dashboard" | "riwayat") => {
    setActiveTab(tab);
    sessionStorage.setItem("activeTab", tab);
  };

  const muatData = useCallback(async () => {
    try {
      setLogs(await getLogPerjalanan());
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    muatData();
  }, [muatData]);

  const jalankanAksi = async (
    aksi: () => Promise<unknown>,
    pesanError: string,
    setelahSukses?: () => void
  ) => {
    try {
      await aksi();
      await muatData();
      setelahSukses?.();
    } catch (error) {
      console.error(pesanError, error);
      alert(pesanError);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-24 bg-slate-100 text-black">
      <main className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center h-64 text-sm font-semibold text-black">
            Memuat data perjalanan...
          </div>
        ) : activeTab === "dashboard" ? (
          <DashboardView logList={logs} onSelesaikan={setLogSelesai} />
        ) : (
          <RiwayatView
            logs={logs}
            onHapus={(id) =>
              jalankanAksi(
                () => hapusLogPerjalanan(id),
                "Gagal menghapus data dari database."
              )
            }
          />
        )}
      </main>

      {showFormCatat && (
        <FormCatat
          onClose={() => setShowFormCatat(false)}
          onSimpan={(dataBaru) =>
            jalankanAksi(
              () => tambahLogBerangkat(dataBaru),
              "Gagal menyimpan data ke database.",
              () => {
                setShowFormCatat(false);
                gantiTab("dashboard");
              }
            )
          }
        />
      )}

      {logSelesai && (
        <FormSelesai
          log={logSelesai}
          onClose={() => setLogSelesai(null)}
          onSimpanSelesai={(logId, dataSelesai) =>
            jalankanAksi(
              () => selesaikanLogPerjalanan(logId, dataSelesai),
              "Gagal memperbarui data selesai.",
              () => setLogSelesai(null)
            )
          }
        />
      )}

      <BottomNavbar
        activeTab={activeTab}
        onChangeTab={gantiTab}
        onOpenCatat={() => setShowFormCatat(true)}
      />
    </div>
  );
}