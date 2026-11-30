"use client";

import { Kendaraan, LogPerjalanan } from "@/app/types";

interface UnitCardProps {
  unit: Kendaraan;
  status: "Terpakai" | "Tersedia";
  logAktif?: LogPerjalanan;
  logTerakhir?: LogPerjalanan;
  onSelesaikan: (log: LogPerjalanan) => void;
}

const getBbmStyle = (bbm?: string) => {
  const v = (bbm || "").toLowerCase();
  if (/hampir habis|habis|^e\b|\(e\)/.test(v)) {
    return "text-red-700 bg-red-50 border-red-200";
  }
  if (/3\/4|1\/2|1\/4/.test(v)) {
    return "text-amber-700 bg-amber-50 border-amber-200";
  }
  return "text-emerald-700 bg-emerald-50 border-emerald-200";
};

const formatTanggal = (tgl?: string) => {
  if (!tgl) return "-";
  const parts = tgl.split("-");
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return tgl;
};

const formatJam = (jam?: string) => {
  if (!jam) return "-";
  return /wib|wita|wit/i.test(jam) ? jam : `${jam} WIB`;
};

function InfoRow({
  label,
  value,
  bold = true,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-2">
      <div className="flex items-baseline justify-between w-28 shrink-0 text-slate-700 font-semibold">
        <span>{label}</span>
        <span>:</span>
      </div>
      <span
        className={bold ? "font-bold text-slate-900" : "font-semibold text-slate-800"}
      >
        {value}
      </span>
    </div>
  );
}

export default function UnitCard({
  unit,
  status,
  logAktif,
  logTerakhir,
  onSelesaikan,
}: UnitCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-slate-900 text-base">{unit.nama}</h2>
            <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
              {unit.jenis}
            </span>
          </div>
          <p className="text-xs font-semibold text-blue-600 mt-0.5">{unit.plat}</p>
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            status === "Terpakai"
              ? "bg-amber-100 text-amber-800"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {status}
        </span>
      </div>

      {logAktif ? (
        <>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-2 text-xs">
            <InfoRow label="Pengguna" value={logAktif.pengguna} />
            <InfoRow label="Tujuan" value={logAktif.tujuan} />
            <InfoRow
              label="Berangkat"
              value={`${formatJam(logAktif.jamBerangkat)} (${formatTanggal(
                logAktif.tanggalBerangkat
              )})`}
            />
            <InfoRow label="BBM Awal" value={logAktif.bensinBerangkat} bold={false} />
          </div>

          <button
            type="button"
            onClick={() => onSelesaikan(logAktif)}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg"
          >
            Selesaikan Perjalanan
          </button>
        </>
      ) : (
        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-2 text-xs">
          {logTerakhir ? (
            <>
              <div className="flex items-center justify-between gap-3 pb-2 border-b border-slate-200">
                <span className="text-slate-800 font-bold">Sisa BBM Terakhir</span>
                <span
                  className={`font-bold px-2.5 py-0.5 rounded border shrink-0 ${getBbmStyle(
                    logTerakhir.bensinSelesai
                  )}`}
                >
                  {logTerakhir.bensinSelesai || "-"}
                </span>
              </div>

              <div className="space-y-1.5 pt-0.5">
                <InfoRow label="Terakhir dipakai" value={logTerakhir.pengguna} />
                <InfoRow label="Tujuan" value={logTerakhir.tujuan} />
                <InfoRow
                  label="Kembali"
                  value={`${formatJam(logTerakhir.jamSelesai)} (${formatTanggal(
                    logTerakhir.tanggalSelesai || logTerakhir.tanggalBerangkat
                  )})`}
                />
              </div>
            </>
          ) : (
            <p className="text-slate-600 italic font-semibold text-center py-1">
              Belum ada riwayat penggunaan.
            </p>
          )}
        </div>
      )}
    </div>
  );
}