"use client";

import { LogPerjalanan } from "../types";

interface RiwayatCardProps {
  log: LogPerjalanan;
  konfirmasiHapus: boolean;
  onMintaHapus: (id: string) => void;
  onBatalHapus: () => void;
  onKonfirmasiHapus: (id: string) => void;
}

const getBbmStyle = (bbm?: string) => {
  const v = (bbm || "").toLowerCase();
  if (/hampir habis|habis|^e\b|\(e\)/.test(v)) return "text-red-700 bg-red-50 border-red-200";
  if (/3\/4|1\/2|1\/4/.test(v)) return "text-amber-700 bg-amber-50 border-amber-200";
  return "text-emerald-700 bg-emerald-50 border-emerald-200";
};

const formatTanggal = (tgl?: string) => {
  if (!tgl) return "-";
  const p = tgl.split("-");
  return p.length === 3 && p[0].length === 4 ? `${p[2]}-${p[1]}-${p[0]}` : tgl;
};

const formatJam = (jam?: string) =>
  !jam ? "-" : /wib|wita|wit/i.test(jam) ? jam : `${jam} WIB`;

function hitungDurasi(log: LogPerjalanan): string {
  if (!log.tanggalSelesai || !log.jamSelesai) return "Sedang berlangsung";
  const menit = Math.round(
    (new Date(`${log.tanggalSelesai}T${log.jamSelesai}`).getTime() -
      new Date(`${log.tanggalBerangkat}T${log.jamBerangkat}`).getTime()) /
      60000
  );
  if (Number.isNaN(menit) || menit < 0) return "-";
  const j = Math.floor(menit / 60);
  const m = menit % 60;
  return [j ? `${j} jam` : "", m ? `${m} menit` : ""].filter(Boolean).join(" ") || "0 menit";
}

function DetailRow({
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
      <div className="flex items-baseline justify-between w-24 shrink-0 text-slate-600 font-semibold">
        <span>{label}</span>
        <span>:</span>
      </div>
      <span className={bold ? "font-bold text-slate-900" : "font-semibold text-slate-800"}>
        {value}
      </span>
    </div>
  );
}

function BbmBadge({ nilai }: { nilai?: string }) {
  const teks = nilai || "-";
  return (
    <span className={`font-bold px-2 py-0.5 rounded border shrink-0 ${getBbmStyle(teks)}`}>
      {teks}
    </span>
  );
}

export default function RiwayatCard({
  log,
  konfirmasiHapus,
  onMintaHapus,
  onBatalHapus,
  onKonfirmasiHapus,
}: RiwayatCardProps) {
  const sudahSelesai = Boolean(log.jamSelesai);

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-sm">{log.namaKendaraan}</span>
            <span className="text-xs font-bold text-blue-600">{log.plat}</span>
          </div>
          <p className="text-xs text-slate-600 font-medium mt-0.5">
            Pengguna: <span className="font-bold text-slate-900">{log.pengguna}</span>
          </p>
        </div>

        <span
          className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
            sudahSelesai ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
          }`}
        >
          {sudahSelesai ? "Selesai" : "Terpakai"}
        </span>
      </div>

      <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs space-y-2">
        <DetailRow label="Tujuan" value={log.tujuan} />
        <DetailRow
          label="Berangkat"
          value={`${formatJam(log.jamBerangkat)} (${formatTanggal(log.tanggalBerangkat)})`}
        />
        {sudahSelesai && (
          <DetailRow
            label="Selesai"
            value={`${formatJam(log.jamSelesai)} (${formatTanggal(log.tanggalSelesai)})`}
          />
        )}
        <DetailRow label="Durasi" value={hitungDurasi(log)} bold={false} />

        <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
          <div className="flex items-baseline justify-between w-24 shrink-0 text-slate-600 font-semibold">
            <span>Bensin</span>
            <span>:</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <BbmBadge nilai={log.bensinBerangkat} />
            {sudahSelesai && (
              <>
                <span className="text-slate-500 font-bold">→</span>
                <BbmBadge nilai={log.bensinSelesai} />
              </>
            )}
          </div>
        </div>
      </div>

      {konfirmasiHapus ? (
        <div className="flex items-center justify-between gap-2 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
          <span className="text-xs font-semibold text-rose-800">Yakin hapus catatan ini?</span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={onBatalHapus}
              className="px-3 py-1 rounded-lg bg-white text-slate-700 text-xs font-semibold border border-slate-200"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={() => onKonfirmasiHapus(log.id)}
              className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold"
            >
              Ya, Hapus
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onMintaHapus(log.id)}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 px-2.5 py-1 rounded-lg hover:bg-rose-50 transition"
          >
            Hapus Catatan
          </button>
        </div>
      )}
    </div>
  );
}