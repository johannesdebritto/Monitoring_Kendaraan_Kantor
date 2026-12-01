"use client";

import { LogPerjalanan } from "../types";
import PickerJam from "./PickerJam";

export interface FormSelesaiState {
  tanggalSelesai: string;
  jamSelesai: string;
  bensinSelesai: string;
}

interface FormCatatSelesaiProps {
  log: LogPerjalanan;
  form: FormSelesaiState;
  infoBerangkat: { tanggal: string; jam: string };
  onChange: <K extends keyof FormSelesaiState>(key: K, val: FormSelesaiState[K]) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-black focus:outline-none focus:ring-2 focus:ring-emerald-600";

export default function FormCatatSelesai({
  log,
  form,
  infoBerangkat,
  onChange,
  onSubmit,
  onClose,
}: FormCatatSelesaiProps) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 max-h-[92vh] overflow-y-auto shadow-2xl text-black">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-black">Selesaikan Perjalanan</h2>
            <p className="text-xs font-medium text-black">Catat waktu kembali & sisa bahan bakar</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-black flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-black text-sm">
              {log.namaKendaraan} ({log.plat})
            </span>
            <span className="px-2 py-0.5 rounded-md bg-blue-100 text-black font-bold shrink-0">
              {log.jenis}
            </span>
          </div>
          <p className="font-semibold">Pengguna : <span className="font-bold">{log.pengguna}</span></p>
          <p className="font-semibold">Tujuan : <span className="font-bold">{log.tujuan}</span></p>
          <p className="font-semibold">
            Berangkat : <span className="font-bold">{infoBerangkat.jam} ({infoBerangkat.tanggal})</span>
          </p>
          <p className="font-semibold">Bensin Awal : <span className="font-bold">{log.bensinBerangkat}</span></p>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">Tanggal Selesai</label>
              <input
                type="date"
                required
                value={form.tanggalSelesai}
                onChange={(e) => onChange("tanggalSelesai", e.target.value)}
                className={`${inputCls} px-3`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Jam Selesai (WIB)</label>
              <PickerJam
                value={form.jamSelesai}
                onChange={(val) => onChange("jamSelesai", val)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">Sisa Bensin</label>
            <input
              type="text"
              autoComplete="off"
              required
              placeholder="Contoh: Full, 8 bar, 2 bar"
              value={form.bensinSelesai}
              onChange={(e) => onChange("bensinSelesai", e.target.value)}
              className={inputCls}
            />
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 rounded-xl border border-slate-300 text-black text-sm font-bold hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="w-2/3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md shadow-emerald-600/20 transition"
            >
              Simpan Selesai
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}