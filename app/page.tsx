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
import TopHeader from "./components/TopHeader";
import DashboardView from "./components/DashboardView";
import RiwayatView from "./components/RiwayatView";
import FormCatat from "./components/FormatCatat";
import FormSelesai from "./components/FormatSelesai";
import BottomNavbar from "./components/BottomNavbar";
import ProfileModal from "./components/ProfileModal";

type TabKey = "dashboard" | "riwayat";

export default function HomePage() {
  const { session, role, loading: authLoading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [logs, setLogs] = useState<LogPerjalanan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFormCatat, setShowFormCatat] = useState(false);
  const [logSelesai, setLogSelesai] = useState<LogPerjalanan | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const gantiTab = useCallback((tab: TabKey) => {
    setActiveTab(tab);
    sessionStorage.setItem("activeTab", tab);
  }, []);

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

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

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

  const emailUser = session.user.email || "-";

  return (
    <div className="min-h-screen flex flex-col pb-24 bg-slate-100 text-black">
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm bg-emerald-700 text-white px-4 py-3 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 shrink-0">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toast}</span>
        </div>
      )}

      <TopHeader
        userId={session.user.id}
        email={emailUser}
        role={role}
        onOpenProfile={() => setShowProfile(true)}
        onLogout={logout}
      />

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
              async () => {
                await tambahLogBerangkat(dataBaru);
                const d = dataBaru as Record<string, unknown>;

                fetch("/api/push/send", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    namaStaf: String(d.namaPengaju || d.nama || emailUser),
                    kendaraan: String(d.kendaraan || d.jenis || "Kendaraan Dinas"),
                    tujuan: String(d.tujuan || "-"),
                    tanggal: new Date().toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }),
                  }),
                }).catch((err) =>
                  console.error("Gagal mengirim notifikasi WA:", err)
                );
              },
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

      {showProfile && (
        <ProfileModal
          email={emailUser}
          role={role}
          onClose={() => setShowProfile(false)}
          onSuccess={(pesan) => setToast(pesan)}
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