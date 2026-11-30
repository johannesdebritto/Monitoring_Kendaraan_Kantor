import { Kendaraan, LogPerjalanan } from "./types";

export const KENDARAAN_AWAL: Kendaraan[] = [
  { id: "k-1", nama: "Toyota Avanza", plat: "B 1234 KAC", jenis: "Mobil" },
  { id: "k-2", nama: "Honda Brio", plat: "B 5678 KAC", jenis: "Mobil" },
  { id: "k-3", nama: "Honda Vario 160", plat: "B 3412 KAC", jenis: "Motor" },
  { id: "k-4", nama: "Yamaha NMAX", plat: "B 8821 KAC", jenis: "Motor" },
];

export const LOG_AWAL: LogPerjalanan[] = [
  {
    id: "log-1",
    kendaraanId: "k-1",
    namaKendaraan: "Toyota Avanza",
    plat: "B 1234 KAC",
    jenis: "Mobil",
    pengguna: "Rizky Pratama",
    tujuan: "Kunjungan lapangan & koordinasi proyek",
    tanggalBerangkat: "2026-11-30",
    jamBerangkat: "08:15",
    bensinBerangkat: "Full (4/4)",
  },
];