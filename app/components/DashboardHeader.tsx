"use client";

interface DashboardHeaderProps {
  totalAktif?: number;
  jumlahTampil?: number;
  jenis?: "Semua" | "Mobil" | "Motor";
  onChangeJenis?: (val: "Semua" | "Mobil" | "Motor") => void;
}

export default function DashboardHeader({
  totalAktif,
  jumlahTampil,
  jenis,
  onChangeJenis,
}: DashboardHeaderProps) {
  return (
    <header className="bg-white border-b border-slate-300 text-black">
      <div className="px-4 pt-4 pb-3 border-b border-slate-200 space-y-3">
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-black leading-snug">
            Monitoring Armada Sugar TTS
          </h1>
          <p className="text-xs font-medium text-black">
            Rekap kendaraan dinas yang sedang bertugas di lapangan
          </p>
        </div>

        {jumlahTampil !== undefined && totalAktif !== undefined && (
          <div className="flex items-center justify-between bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2">
            <span className="text-xs font-bold uppercase text-black">Aktif</span>
            <span className="text-base font-extrabold text-black leading-tight">
              {jumlahTampil}
              <span className="text-xs font-semibold">/{totalAktif}</span>
            </span>
          </div>
        )}
      </div>

      {jenis && onChangeJenis && (
        <div className="px-4 py-2.5 bg-slate-50 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-black">Filter Armada :</span>
          <div className="flex items-center gap-1.5">
            {(["Semua", "Mobil", "Motor"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onChangeJenis(item)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                  jenis === item
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-black border-slate-300 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}