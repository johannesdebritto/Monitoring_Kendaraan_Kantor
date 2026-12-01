"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import PickerJam from "./PickerJam";

interface FormCatatProps {
  onClose: () => void;
  onSimpan: (data: Omit<LogPerjalanan, "id">) => void;
}

const SARAN_BENSIN = ["Full (4/4)", "3/4", "1/2", "1/4", "Hampir Habis (E)"];

export default function FormCatat({ onClose, onSimpan }: FormCatatProps) {
  const today = new Date().toISOString().split("T")[0];
  const nowTime = new Date().toTimeString().slice(0, 5);

  const [pengguna, setPengguna] = useState("");
  const [tanggalBerangkat, setTanggal] = useState(today);
  const [jamBerangkat, setJamBerangkat] = useState(nowTime);
  const [jenis, setJenis] = useState<"Mobil" | "Motor">("Mobil");
  const [namaKendaraan, setNamaKendaraan] = useState("");
  const [plat, setPlat] = useState("");
  const [bensinBerangkat, setBensinAwal] = useState("Full (4/4)");
  const [tujuan, setTujuan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaKendaraan.trim() || !plat.trim() || !pengguna.trim() || !tujuan.trim()) {
      return;
    }

    onSimpan({
      kendaraanId: "",
      namaKendaraan: namaKendaraan.trim(),
      plat: plat.trim().toUpperCase(),
      jenis,
      pengguna: pengguna.trim(),
      tanggalBerangkat,
      jamBerangkat,
      bensinBerangkat: bensinBerangkat.trim(),
      tujuan: tujuan.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Catat Pemakaian</h2>
            <p className="text-xs text-slate-400">Ketik manual data keberangkatan kendaraan</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              1. Nama Pengguna
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              value={pengguna}
              onChange={(e) => setPengguna(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                2. Tanggal Pakai
              </label>
              <input
                type="date"
                required
                value={tanggalBerangkat}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                3. Waktu Pakai (WIB)
              </label>
              <PickerJam value={jamBerangkat} onChange={setJamBerangkat} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              4. Jenis / Bar Kendaraan
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["Mobil", "Motor"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setJenis(item)}
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
                    jenis === item
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                5. Nama Kendaraan
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Toyota Avanza"
                value={namaKendaraan}
                onChange={(e) => setNamaKendaraan(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                6. Plat Nomor
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: B 1234 ABC"
                value={plat}
                onChange={(e) => setPlat(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              7. Kondisi Bensin Awal
            </label>
            <input
              type="text"
              list="saran-bensin-awal"
              required
              placeholder="Ketik kondisi bensin, misal: 3/4 atau Full"
              value={bensinBerangkat}
              onChange={(e) => setBensinAwal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="saran-bensin-awal">
              {SARAN_BENSIN.map((level) => (
                <option key={level} value={level} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              8. Tujuan Perjalanan
            </label>
            <textarea
              rows={2}
              required
              placeholder="Contoh: Antar berkas ke Kantor Pusat"
              value={tujuan}
              onChange={(e) => setTujuan(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="w-2/3 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-md shadow-blue-600/20 transition"
            >
              Mulai Pakai
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}