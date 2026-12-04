"use client";

import { useState, useEffect, useCallback } from "react";
import { LogPerjalanan } from "./types";
import {
  getLogPerjalanan,
  tambahLogBerangkat,
  selesaikanLogPerjalanan,
  hapusLogPerjalanan,
  ubahStatusPersetujuan,
} from "../lib/kendaraanService";
import { useAuth } from "./hooks/useAuth";
import LoginView from "./components/LoginView";
import DashboardView from "./components/DashboardView";
import RiwayatView from "./components/RiwayatView";
import FormCatat from "./components/FormatCatat";
import FormSelesai from "./components/FormatSelesai";
import BottomNavbar from "./components/BottomNavbar";

export default function HomePage() {
  const { session, role, loading: authLoading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<"dashboard" | "riwayat">("dashboard");
  const [logs, setLogs] = useState<LogPerjalanan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFormCatat, setShowFormCatat] = useState(false);
  const [logSelesai, setLogSelesai] = useState<LogPerjalanan | null>(null);

  const gantiTab = (tab: "dashboard" | "riwayat") => {
    setActiveTab(tab);
    sessionStorage.setItem("activeTab", tab);
  };

  const muatData = useCallback(async () => {
    if (!session) return;
    setIsLoading(true);
    try {
      setLogs(await getLogPerjalanan());
    } catch (error) {
      console.error("Gagal memuat data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    const savedTab = sessionStorage.getItem("activeTab");
    if (savedTab === "dashboard" || savedTab === "riwayat") {
      setActiveTab(savedTab);
    }
  }, []);

  useEffect(() => {
    muatData();
  }, [muatData]);

  const jalankanAksi = async (
    aksi: () => Promise<unknown>,
    pesanError: string,
    onSuccess?: () => void
  ) => {
    try {
      await aksi();
      await muatData();
      onSuccess?.();
    } catch (error) {
      console.error(pesanError, error);
      alert(pesanError);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-semibold">
        Memeriksa sesi login...
      </div>
    );
  }

  if (!session) return <LoginView />;

  return (
    <div className="min-h-screen flex flex-col pb-24 bg-slate-100 text-black">
      <header className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-600 truncate max-w-[160px]">{session.user.email}</span>
          <span
            className={`px-2 py-0.5 rounded-full font-semibold uppercase text-[10px] ${
              role === "atasan" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"
            }`}
          >
            {role}
          </span>
        </div>
        <button onClick={logout} className="text-red-600 font-semibold hover:underline">
          Keluar
        </button>
      </header>

      <main className="flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center h-64 text-sm font-semibold">
            Memuat data perjalanan...
          </div>
        ) : activeTab === "dashboard" ? (
          <DashboardView
            logList={logs}
            role={role}
            onSelesaikan={setLogSelesai}
            onUbahStatus={(logId, status) =>
              jalankanAksi(
                () => ubahStatusPersetujuan(logId, status),
                "Gagal memperbarui status persetujuan."
              )
            }
          />
        ) : (
          <RiwayatView
            logs={logs}
            role={role}
            onHapus={(id) =>
              jalankanAksi(() => hapusLogPerjalanan(id), "Gagal menghapus data dari database.")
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
              () => {
                setLogSelesai(null);
                gantiTab("riwayat");
              }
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