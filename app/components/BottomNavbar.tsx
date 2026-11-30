"use client";

interface BottomNavbarProps {
  activeTab: "dashboard" | "riwayat";
  onChangeTab: (tab: "dashboard" | "riwayat") => void;
  onOpenCatat: () => void;
}

export default function BottomNavbar({
  activeTab,
  onChangeTab,
  onOpenCatat,
}: BottomNavbarProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 px-6 py-2 flex items-center justify-between z-40">
      {/* Tombol 1: Dashboard */}
      <button
        type="button"
        onClick={() => onChangeTab("dashboard")}
        className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition ${
          activeTab === "dashboard"
            ? "text-blue-600 font-semibold"
            : "text-slate-400 hover:text-slate-600"
        }`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className="text-xs">Dashboard</span>
      </button>

      {/* Tombol 2: + Catat (Tengah Menonjol) */}
      <button
        type="button"
        onClick={onOpenCatat}
        aria-label="Catat Perjalanan"
        className="-mt-7 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white w-14 h-14 rounded-full shadow-lg shadow-blue-600/30 flex items-center justify-center transition"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Tombol 3: Riwayat */}
      <button
        type="button"
        onClick={() => onChangeTab("riwayat")}
        className={`flex flex-col items-center gap-1 py-1 px-4 rounded-xl transition ${
          activeTab === "riwayat"
            ? "text-blue-600 font-semibold"
            : "text-slate-400 hover:text-slate-600"
        }`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-xs">Riwayat</span>
      </button>
    </nav>
  );
}