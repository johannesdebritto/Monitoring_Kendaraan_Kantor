import { supabase } from "./supabase";
import { LogPerjalanan } from "../app/types";

export async function getLogPerjalanan(): Promise<LogPerjalanan[]> {
  const { data, error } = await supabase
    .from("riwayat_perjalanan")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map((row: any) => ({
    id: row.id,
    kendaraanId: row.kendaraan_id || row.id,
    namaKendaraan: row.nama_unit || "",
    plat: row.plat_nomor || "",
    jenis: (row.jenis as "Mobil" | "Motor") || "Mobil",
    pengguna: row.nama_pengemudi,
    tujuan: row.keperluan || row.lokasi_tujuan || "",
    tanggalBerangkat: row.tanggal_berangkat,
    jamBerangkat: row.jam_berangkat,
    bensinBerangkat: row.bbm_awal,
    tanggalSelesai: row.tanggal_selesai || undefined,
    jamSelesai: row.jam_selesai || undefined,
    bensinSelesai: row.bbm_akhir || undefined,
    statusPersetujuan: row.status_persetujuan || "menunggu",
    waktuPersetujuan: row.waktu_persetujuan || undefined,
  }));
}

export async function tambahLogBerangkat(logBaru: Omit<LogPerjalanan, "id">) {
  const { error: insertError } = await supabase
    .from("riwayat_perjalanan")
    .insert([
      {
        kendaraan_id: null,
        nama_unit: logBaru.namaKendaraan.trim(),
        plat_nomor: logBaru.plat.trim().toUpperCase(),
        jenis: logBaru.jenis,
        nama_pengemudi: logBaru.pengguna.trim(),
        tanggal_berangkat: logBaru.tanggalBerangkat,
        jam_berangkat: logBaru.jamBerangkat,
        bbm_awal: logBaru.bensinBerangkat.trim(),
        lokasi_tujuan: logBaru.tujuan.trim(),
        keperluan: logBaru.tujuan.trim(),
        status_perjalanan: "Berangkat",
        status_persetujuan: "menunggu",
      },
    ]);

  if (insertError) throw insertError;
}

export async function ubahStatusPersetujuan(
  logId: string,
  status: "disetujui" | "ditolak"
) {
  const { error } = await supabase
    .from("riwayat_perjalanan")
    .update({
      status_persetujuan: status,
      waktu_persetujuan: new Date().toISOString(),
    })
    .eq("id", logId);

  if (error) throw error;
}

export async function selesaikanLogPerjalanan(
  logId: string,
  dataSelesai: {
    tanggalSelesai: string;
    jamSelesai: string;
    bensinSelesai: string;
  }
) {
  const { data, error: updateError } = await supabase
    .from("riwayat_perjalanan")
    .update({
      tanggal_selesai: dataSelesai.tanggalSelesai,
      jam_selesai: dataSelesai.jamSelesai,
      bbm_akhir: dataSelesai.bensinSelesai.trim(),
      status_perjalanan: "Selesai",
    })
    .eq("id", logId)
    .select();

  if (updateError) throw updateError;
  if (!data || data.length === 0) {
    throw new Error("Update gagal: izin UPDATE di Supabase belum aktif.");
  }
}

export async function hapusLogPerjalanan(logId: string) {
  const { data, error } = await supabase
    .from("riwayat_perjalanan")
    .delete()
    .eq("id", logId)
    .select();

  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error("Hapus gagal: izin DELETE di Supabase belum aktif.");
  }
}