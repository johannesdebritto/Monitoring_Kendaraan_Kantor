export type StatusPersetujuan = "menunggu" | "disetujui" | "ditolak";

export interface Kendaraan {
  id: string;
  nama: string;
  plat: string;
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

  tanggalBerangkat: string;
  jamBerangkat: string;
  bensinBerangkat: string;

  tanggalSelesai?: string;
  jamSelesai?: string;
  bensinSelesai?: string;

  statusPersetujuan?: StatusPersetujuan;
  waktuPersetujuan?: string;
}