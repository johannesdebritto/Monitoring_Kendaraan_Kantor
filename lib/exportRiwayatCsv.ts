import { LogPerjalanan } from "../app/types";

const HIDDEN_KEYS = new Set([
  "id",
  "kendaraan_id",
  "kendaraanId",
  "waktu_persetujuan",
  "waktuPersetujuan",
  "tanggal_persetujuan",
  "tanggalPersetujuan",
  "jam_persetujuan",
  "jamPersetujuan",
]);

const LABEL_MAP: Record<string, string> = {
  namaKendaraan: "Kendaraan",
  nama_kendaraan: "Kendaraan",
  nopol: "No. Polisi",
  platNomor: "No. Polisi",
  plat_nomor: "No. Polisi",
  pengemudi: "Pengemudi",
  namaDriver: "Pengemudi",
  tujuan: "Tujuan",
  keperluan: "Keperluan",
  tanggalBerangkat: "Tanggal Berangkat",
  tanggal_berangkat: "Tanggal Berangkat",
  jamBerangkat: "Jam Berangkat",
  jam_berangkat: "Jam Berangkat",
  jamSelesai: "Jam Selesai",
  jam_selesai: "Jam Selesai",
  kmAwal: "KM Awal",
  km_awal: "KM Awal",
  kmAkhir: "KM Akhir",
  km_akhir: "KM Akhir",
  statusPersetujuan: "Status Persetujuan",
  status_persetujuan: "Status Persetujuan",
  disetujuiOleh: "Disetujui Oleh",
  disetujui_oleh: "Disetujui Oleh",
};

const toWibDate = (raw: unknown) => {
  if (!raw) return "-";
  const d = new Date(String(raw));
  if (Number.isNaN(d.getTime())) return String(raw);
  return d.toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const toWibTime = (raw: unknown) => {
  if (!raw) return "-";
  const d = new Date(String(raw));
  if (Number.isNaN(d.getTime())) return String(raw);
  return d
    .toLocaleTimeString("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    .replace(/\./g, ":");
};

const toLabel = (key: string) =>
  LABEL_MAP[key] ||
  key
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();

const escapeCell = (val: unknown) =>
  `"${String(val ?? "-").replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;

export function downloadRiwayatCsv(logs: LogPerjalanan[], labelFilter: string) {
  if (logs.length === 0) return;

  const rowsData = logs as unknown as Record<string, unknown>[];
  const keys = Object.keys(rowsData[0]).filter((k) => !HIDDEN_KEYS.has(k));
  const headers = ["No", ...keys.map(toLabel), "Tanggal Persetujuan", "Waktu Persetujuan"];

  const lines = rowsData.map((row, i) => {
    const rawApproval =
      row.waktu_persetujuan ??
      row.waktuPersetujuan ??
      row.tanggal_persetujuan ??
      row.tanggalPersetujuan ??
      "";

    return [
      i + 1,
      ...keys.map((k) => row[k]),
      toWibDate(rawApproval),
      toWibTime(rawApproval),
    ]
      .map(escapeCell)
      .join(";");
  });

  const blob = new Blob(["\uFEFF" + [headers.join(";"), ...lines].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `riwayat-armada-${labelFilter}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}