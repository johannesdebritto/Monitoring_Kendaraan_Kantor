import { supabase } from "./supabase";
import { Kendaraan, LogPerjalanan } from "../app/types"; // sesuaikan path import types.ts kamu

// 1. Ambil daftar master kendaraan (di-mapping ke tipe Kendaraan milikmu)
export async function getDaftarKendaraan(): Promise<Kendaraan[]> {
  const { data, error } = await supabase
    .from("kendaraan")
    .select("*")
    .order("nama_unit", { ascending: true });

  if (error) throw error;

  return (data || []).map((item) => ({
    id: item.id,
    nama: item.nama_unit,
    plat: item.plat_nomor,
    jenis: item.jenis as "Mobil" | "Motor",
  }));
}

// 2. Ambil semua riwayat perjalanan (di-mapping ke tipe LogPerjalanan milikmu)
export async function getLogPerjalanan(): Promise<LogPerjalanan[]> {
  const { data, error } = await supabase
    .from("riwayat_perjalanan")
    .select(`
      *,
      kendaraan (nama_unit, plat_nomor, jenis)
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map((row: any) => ({
    id: row.id,
    kendaraanId: row.kendaraan_id,
    namaKendaraan: row.kendaraan?.nama_unit || "",
    plat: row.kendaraan?.plat_nomor || "",
    jenis: (row.kendaraan?.jenis as "Mobil" | "Motor") || "Mobil",
    pengguna: row.nama_pengemudi,
    tujuan: row.keperluan, // atau gabungan lokasi_tujuan jika ada field terpisah di types.ts
    tanggalBerangkat: row.tanggal_berangkat,
    jamBerangkat: row.jam_berangkat,
    bensinBerangkat: row.bbm_awal,
    tanggalSelesai: row.tanggal_selesai || undefined,
    jamSelesai: row.jam_selesai || undefined,
    bensinSelesai: row.bbm_akhir || undefined,
  }));
}

// 3. Simpan catatan keberangkatan baru
export async function tambahLogBerangkat(logBaru: Omit<LogPerjalanan, "id">) {
  const { error: insertError } = await supabase
    .from("riwayat_perjalanan")
    .insert([
      {
        kendaraan_id: logBaru.kendaraanId,
        nama_pengemudi: logBaru.pengguna,
        tanggal_berangkat: logBaru.tanggalBerangkat,
        jam_berangkat: logBaru.jamBerangkat,
        bbm_awal: logBaru.bensinBerangkat,
        lokasi_tujuan: logBaru.tujuan,
        keperluan: logBaru.tujuan,
        status_perjalanan: "Berangkat",
      },
    ]);

  if (insertError) throw insertError;

  await supabase
    .from("kendaraan")
    .update({ status: "Dipakai" })
    .eq("id", logBaru.kendaraanId);
}

// 4. Update catatan saat perjalanan selesai
export async function selesaikanLogPerjalanan(
  logId: string,
  kendaraanId: string,
  dataSelesai: {
    tanggalSelesai: string;
    jamSelesai: string;
    bensinSelesai: string;
  }
) {
  const { error: updateError } = await supabase
    .from("riwayat_perjalanan")
    .update({
      tanggal_selesai: dataSelesai.tanggalSelesai,
      jam_selesai: dataSelesai.jamSelesai,
      bbm_akhir: dataSelesai.bensinSelesai,
      status_perjalanan: "Selesai",
    })
    .eq("id", logId);

  if (updateError) throw updateError;

  await supabase
    .from("kendaraan")
    .update({ status: "Tersedia" })
    .eq("id", kendaraanId);
}

// 5. Hapus catatan perjalanan dari database
export async function hapusLogPerjalanan(logId: string, kendaraanId?: string) {
  const { error } = await supabase
    .from("riwayat_perjalanan")
    .delete()
    .eq("id", logId);

  if (error) throw error;

  // Jika log yang dihapus masih berstatus 'Berangkat', kembalikan status kendaraan jadi 'Tersedia'
  if (kendaraanId) {
    await supabase
      .from("kendaraan")
      .update({ status: "Tersedia" })
      .eq("id", kendaraanId);
  }
}