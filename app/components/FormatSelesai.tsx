"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import PickerJam from "./PickerJam";

interface FormSelesaiProps {
  log: LogPerjalanan;
  onClose: () => void;
  onSimpanSelesai: (
    logId: string,
    dataSelesai: {
      tanggalSelesai: string;
      jamSelesai: string;
      bensinSelesai: string;
    }
  ) => void;
}

const PILIHAN_BENSIN = ["Full (4/4)", "3/4", "1/2", "1/4", "Hampir Habis (E)"];

const formatTanggal = (tgl?: string) => {
  if (!tgl) return "-";
  const p = tgl.split("-");
  return p.length === 3 && p[0].length === 4 ? `${p[2]}-${p[1]}-${p[0]}` : tgl;
};

const formatJam = (jam?: string) =>
  !jam ? "-" : /wib|wita|wit/i.test(jam) ? jam : `${jam} WIB`;

export default function FormSelesai({
  log,
  onClose,
  onSimpanSelesai,
}: FormSelesaiProps) {
  const today = new Date().toISOString().split("T")[0];
  const nowTime = new Date().toTimeString().slice(0, 5);

  const [tanggalSelesai, setTanggalSelesai] = useState(today);
  const [jamSelesai, setJamSelesai] = useState(nowTime);
  const [bensinSelesai, setBensinSelesai] = useState(
    log.bensinBerangkat || "3/4"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSimpanSelesai(log.id, {
      tanggalSelesai,
      jamSelesai,
      bensinSelesai,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Selesaikan Perjalanan
            </h2>
            <p className="text-xs text-slate-500">
              Catat waktu kembali & sisa bahan bakar
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 text-sm">
              {log.namaKendaraan} ({log.plat})
            </span>
            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-semibold">
              {log.jenis}
            </span>
          </div>
          <p className="text-slate-600 font-semibold">
            Pengguna : <strong className="text-slate-900">{log.pengguna}</strong>
          </p>
          <p className="text-slate-600 font-semibold">
            Tujuan : <strong className="text-slate-900">{log.tujuan}</strong>
          </p>
          <p className="text-slate-600 font-semibold">
            Berangkat :{" "}
            <strong className="text-slate-900">
              {formatJam(log.jamBerangkat)} ({formatTanggal(log.tanggalBerangkat)})
            </strong>
          </p>
          <p className="text-slate-600 font-semibold">
            Bensin Awal :{" "}
            <strong className="text-slate-900">{log.bensinBerangkat}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tanggal Selesai
              </label>
              <input
                type="date"
                required
                value={tanggalSelesai}
                onChange={(e) => setTanggalSelesai(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jam Selesai (WIB)
              </label>
              <PickerJam value={jamSelesai} onChange={setJamSelesai} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Sisa Bensin
            </label>
            <select
              required
              value={bensinSelesai}
              onChange={(e) => setBensinSelesai(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PILIHAN_BENSIN.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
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
              className="w-2/3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-md shadow-emerald-600/20 transition"
            >
              Simpan Selesai
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}