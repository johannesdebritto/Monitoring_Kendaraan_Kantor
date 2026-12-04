"use client";

import { LogPerjalanan, StatusPersetujuan } from "@/app/types";
import { UserRole } from "../hooks/useAuth";

interface PerjalananCardProps {
  log: LogPerjalanan;
  role: UserRole;
  onSelesaikan: (log: LogPerjalanan) => void;
  onUbahStatus: (logId: string, status: "disetujui" | "ditolak") => void;
}

const META_STATUS: Record<
  StatusPersetujuan,
  {
    badge: string;
    badgeClass: string;
    dotClass: string;
    label: string;
    boxClass: string;
  }
> = {
  disetujui: {
    badge: "Sedang Dipakai",
    badgeClass: "text-emerald-950 bg-emerald-100 border border-emerald-300",
    dotClass: "bg-emerald-600 animate-pulse",
    label: "Disetujui Pimpinan",
    boxClass: "bg-emerald-50 text-emerald-950 border-emerald-300",
  },
  ditolak: {
    badge: "Ditolak",
    badgeClass: "text-rose-950 bg-rose-100 border border-rose-300",
    dotClass: "bg-rose-600",
    label: "Ditolak Pimpinan",
    boxClass: "bg-rose-50 text-rose-950 border-rose-300",
  },
  menunggu: {
    badge: "Menunggu",
    badgeClass: "text-amber-950 bg-amber-100 border border-amber-300",
    dotClass: "bg-amber-600",
    label: "Menunggu Persetujuan",
    boxClass: "bg-amber-50 text-amber-950 border-amber-300",
  },
};

function formatTgl(tgl?: string) {
  if (!tgl) return "-";
  const [y, m, d] = tgl.split("-");
  return y && m && d ? `${d.padStart(2, "0")}-${m.padStart(2, "0")}-${y.slice(-2)}` : tgl;
}

function formatWaktuKeputusan(iso?: string) {
  if (!iso) return "";
  const dt = new Date(iso);
  if (isNaN(dt.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `Tanggal ${pad(dt.getDate())}-${pad(dt.getMonth() + 1)}-${String(dt.getFullYear()).slice(-2)}, Jam ${pad(dt.getHours())}:${pad(dt.getMinutes())} WIB`;
}

function InfoBox({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`bg-slate-50 border border-slate-200 p-2.5 rounded-xl ${className}`}>
      <p className="text-[11px] text-black font-bold">{label}</p>
      <p className="font-semibold text-black truncate mt-0.5">{value}</p>
    </div>
  );
}

export default function PerjalananCard({
  log,
  role,
  onSelesaikan,
  onUbahStatus,
}: PerjalananCardProps) {
  const status: StatusPersetujuan = log.statusPersetujuan || "menunggu";
  const meta = META_STATUS[status];
  const isMobil = log.jenis === "Mobil";
  const tampilSelesaikan = role === "staf" && status === "disetujui";
  const waktuKeputusan = formatWaktuKeputusan(log.waktuPersetujuan);

  return (
    <div className="bg-white border border-slate-300 rounded-2xl p-4 shadow-xs hover:shadow-md transition-all space-y-3 text-black">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                isMobil
                  ? "bg-blue-100 text-blue-950 border border-blue-300"
                  : "bg-purple-100 text-purple-950 border border-purple-300"
              }`}
            >
              {log.jenis}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full ${meta.badgeClass}`}
            >
              <span className={`w-2 h-2 rounded-full ${meta.dotClass}`} />
              {meta.badge}
            </span>
          </div>

          <div className="space-y-1 pt-1 text-sm">
            <p className="font-semibold">
              <span className="font-bold">Nama :</span> {log.namaKendaraan}
            </p>
            <p className="font-semibold">
              <span className="font-bold">Plat Nomor :</span> {log.plat}
            </p>
          </div>
        </div>

        {tampilSelesaikan && (
          <button
            type="button"
            onClick={() => onSelesaikan(log)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-xs transition shrink-0"
          >
            Selesaikan
          </button>
        )}
      </div>

      <div className="border-t border-slate-200" />

      <div className="grid grid-cols-2 gap-2.5 text-xs">
        <InfoBox label="Pengguna :" value={log.pengguna} />
        <InfoBox label="BBM Awal :" value={log.bensinBerangkat} />
        <InfoBox label="Tujuan :" value={log.tujuan} className="col-span-2" />
        <InfoBox label="Tanggal Berangkat :" value={formatTgl(log.tanggalBerangkat)} />
        <InfoBox label="Waktu Berangkat :" value={`${log.jamBerangkat} WIB`} />
      </div>

      {role === "atasan" && status === "menunggu" && (
        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => onUbahStatus(log.id, "disetujui")}
            className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-bold transition"
          >
            Setujui
          </button>
          <button
            type="button"
            onClick={() => onUbahStatus(log.id, "ditolak")}
            className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs font-bold transition"
          >
            Tolak
          </button>
        </div>
      )}

      <div className={`px-3 py-2 rounded-xl text-xs border space-y-0.5 ${meta.boxClass}`}>
        <p className="font-bold">{meta.label}</p>
        {status !== "menunggu" && waktuKeputusan && (
          <p className="font-medium">Waktu Persetujuan : {waktuKeputusan}</p>
        )}
      </div>
    </div>
  );
}