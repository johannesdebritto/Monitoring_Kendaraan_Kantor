"use client";

import { LogPerjalanan } from "../types";

interface RiwayatCardProps {
  log: LogPerjalanan;
  bolehHapus: boolean;
  konfirmasiHapus: boolean;
  onMintaHapus: (id: string) => void;
  onBatalHapus: () => void;
  onKonfirmasiHapus: (id: string) => void;
}

const clsBbm =
  "inline-block text-xs font-bold px-2.5 py-0.5 rounded-md border text-black";

function getBbmClass(bbm?: string): string {
  const teks = (bbm || "").trim().toLowerCase();
  if (!teks || teks === "-") return `${clsBbm} bg-slate-100 border-slate-300`;
  if (teks.includes("full") || teks.includes("penuh")) {
    return `${clsBbm} bg-emerald-200 border-emerald-500`;
  }
  if (/habis|^e\b|\(e\)|kosong/.test(teks)) {
    return `${clsBbm} bg-rose-200 border-rose-500`;
  }

  const angka = parseFloat(teks.replace(",", "."));
  if (!Number.isNaN(angka)) {
    if (angka >= 7) return `${clsBbm} bg-emerald-200 border-emerald-500`;
    if (angka >= 4) return `${clsBbm} bg-amber-200 border-amber-500`;
    return `${clsBbm} bg-rose-200 border-rose-500`;
  }

  return `${clsBbm} bg-slate-100 border-slate-300`;
}

function fmtTgl(tgl?: string): string {
  if (!tgl) return "-";
  const p = tgl.split("-");
  return p.length === 3
    ? `${p[2].padStart(2, "0")}-${p[1].padStart(2, "0")}-${p[0].slice(-2)}`
    : tgl;
}

function fmtJam(jam?: string): string {
  if (!jam) return "-";
  return /wib|wita|wit/i.test(jam) ? jam : `${jam} WIB`;
}

function hitungDurasi(log: LogPerjalanan): string {
  if (!log.tanggalSelesai || !log.jamSelesai) return "Sedang berlangsung";
  const m = Math.round(
    (new Date(`${log.tanggalSelesai}T${log.jamSelesai}`).getTime() -
      new Date(`${log.tanggalBerangkat}T${log.jamBerangkat}`).getTime()) /
      60000
  );
  if (Number.isNaN(m) || m < 0) return "-";
  const jam = Math.floor(m / 60);
  const menit = m % 60;
  return (
    [jam ? `${jam} jam` : "", menit ? `${menit} menit` : ""]
      .filter(Boolean)
      .join(" ") || "0 menit"
  );
}

function BarisGrid({
  label,
  anak,
  kelas = "text-xs",
}: {
  label: string;
  anak: React.ReactNode;
  kelas?: string;
}) {
  return (
    <div
      className={`grid grid-cols-[118px_12px_1fr] items-baseline gap-1 text-black ${kelas}`}
    >
      <span className="font-bold">{label}</span>
      <span className="font-bold text-center">:</span>
      <div className="font-semibold min-w-0">{anak}</div>
    </div>
  );
}

export default function RiwayatCard({
  log,
  bolehHapus,
  konfirmasiHapus,
  onMintaHapus,
  onBatalHapus,
  onKonfirmasiHapus,
}: RiwayatCardProps) {
  const selesai = Boolean(log.jamSelesai);

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-4 space-y-3 text-black">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
          Detail Perjalanan
        </span>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full border shrink-0 ${
            selesai
              ? "bg-emerald-100 border-emerald-400"
              : "bg-amber-100 border-amber-400"
          }`}
        >
          {selesai ? "Selesai" : "Terpakai"}
        </span>
      </div>

      <div className="bg-slate-50 border border-slate-300 rounded-xl p-3 space-y-2">
        <BarisGrid label="Nama Kendaraan" anak={log.namaKendaraan} kelas="text-sm" />
        <BarisGrid label="Plat Nomor" anak={log.plat} kelas="text-sm" />
        <BarisGrid label="Pengguna" anak={log.pengguna} />

        <div className="pt-2 border-t border-slate-300 space-y-2">
          <BarisGrid label="Tujuan" anak={log.tujuan} />
          <BarisGrid
            label="Berangkat"
            anak={`${fmtJam(log.jamBerangkat)} (${fmtTgl(log.tanggalBerangkat)})`}
          />
          {selesai && (
            <BarisGrid
              label="Selesai"
              anak={`${fmtJam(log.jamSelesai)} (${fmtTgl(log.tanggalSelesai)})`}
            />
          )}
          <BarisGrid label="Durasi" anak={hitungDurasi(log)} />
        </div>

        <div className="pt-2 border-t border-slate-300">
          <BarisGrid
            label="Bensin (Bar)"
            anak={
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={getBbmClass(log.bensinBerangkat)}>
                  {log.bensinBerangkat || "-"}
                </span>
                {selesai && (
                  <>
                    <span className="font-bold">-&gt;</span>
                    <span className={getBbmClass(log.bensinSelesai)}>
                      {log.bensinSelesai || "-"}
                    </span>
                  </>
                )}
              </div>
            }
          />
        </div>
      </div>

      {bolehHapus &&
        (konfirmasiHapus ? (
          <div className="flex items-center justify-between gap-2 bg-rose-50 border border-rose-300 p-2.5 rounded-xl">
            <span className="text-xs font-bold">Yakin hapus catatan ini?</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={onBatalHapus}
                className="px-3 py-1 rounded-lg bg-white text-xs font-bold border border-slate-300"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => onKonfirmasiHapus(log.id)}
                className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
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
              className="text-xs font-bold text-rose-700 hover:bg-rose-50 px-2.5 py-1 rounded-lg transition"
            >
              Hapus Catatan
            </button>
          </div>
        ))}
    </div>
  );
}