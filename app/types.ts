export type StatusPersetujuan = "menunggu" | "disetujui" | "ditolak";

export interface Kendaraan {
  id: string;
  nama: string;       // Contoh: "Toyota Avanza"
  plat: string;       // Contoh: "B 1234 ABC"
  jenis: "Mobil" | "Motor";
}

export interface LogPerjalanan {
  id: string;
  kendaraanId: string;
  namaKendaraan: string;
  plat: string;
  jenis: "Mobil" | "Motor";
  pengguna: string;
  tujuan: string;

  // --- Data Keberangkatan (Form Catat) ---
  tanggalBerangkat: string; // Format: YYYY-MM-DD
  jamBerangkat: string;     // Format: HH:mm
  bensinBerangkat: string;  // Contoh: "Full (4/4)", "3/4", "1/2"

  // --- Data Kepulangan (Form Selesai) ---
  tanggalSelesai?: string;  // Format: YYYY-MM-DD (kosong jika masih terpakai)
  jamSelesai?: string;      // Format: HH:mm (kosong jika masih terpakai)
  bensinSelesai?: string;   // Sisa bensin saat kembali

  // --- Persetujuan Atasan ---
  statusPersetujuan?: StatusPersetujuan;
}