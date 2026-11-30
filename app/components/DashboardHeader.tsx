"use client";

interface DashboardHeaderProps {
  totalUnit: number;
  totalTerpakai: number;
  totalTersedia: number;
  tab: "Terpakai" | "Tersedia";
  jenis: "Semua" | "Mobil" | "Motor";
  onChangeTab: (tab: "Terpakai" | "Tersedia") => void;
  onChangeJenis: (jenis: "Semua" | "Mobil" | "Motor") => void;
}

export default function DashboardHeader({
  totalUnit,
  totalTerpakai,
  totalTersedia,
  tab,
  jenis,
  onChangeTab,
  onChangeJenis,
}: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-4 pt-3.5 pb-2.5 sticky top-0 z-20 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-base font-bold text-slate-900">Monitor Kendaraan</h1>
          <p className="text-xs text-slate-500">
            {totalTerpakai} terpakai • {totalTersedia} tersedia
          </p>
        </div>
        <span className="text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full shrink-0">
          {totalUnit} Unit
        </span>
      </div>

      {/* Tab Terpakai / Tersedia */}
      <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-lg">
        {(["Terpakai", "Tersedia"] as const).map((item) => {
          const aktif = tab === item;
          const jumlah = item === "Terpakai" ? totalTerpakai : totalTersedia;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onChangeTab(item)}
              className={`py-1.5 px-2.5 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                aktif
                  ? item === "Terpakai"
                    ? "bg-white text-amber-700 shadow-2xs"
                    : "bg-white text-emerald-700 shadow-2xs"
                  : "text-slate-600"
              }`}
            >
              <span>{item}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[11px] font-bold ${
                  aktif
                    ? item === "Terpakai"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                    : "bg-slate-200/80 text-slate-700"
                }`}
              >
                {jumlah}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Jenis Kendaraan */}
      <div className="flex items-center gap-1.5">
        {(["Semua", "Mobil", "Motor"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onChangeJenis(item)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              jenis === item
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-600 border-slate-200"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </header>
  );
}