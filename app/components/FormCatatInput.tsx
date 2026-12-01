"use client";

import PickerJam from "./PickerJam";

export interface FormCatatState {
  pengguna: string;
  tanggalBerangkat: string;
  jamBerangkat: string;
  jenis: "Mobil" | "Motor";
  namaKendaraan: string;
  plat: string;
  bensinBerangkat: string;
  tujuan: string;
}

interface FormCatatInputProps {
  form: FormCatatState;
  setForm: React.Dispatch<React.SetStateAction<FormCatatState>>;
  saranBensin: string[];
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function FormCatatInput({
  form,
  setForm,
  saranBensin,
  onSubmit,
  onClose,
}: FormCatatInputProps) {
  const setField = <K extends keyof FormCatatState>(key: K, val: FormCatatState[K]) =>
    setForm((prev) => ({ ...prev, [key]: val }));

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

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">1. Nama Pengguna</label>
            <input
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              value={form.pengguna}
              onChange={(e) => setField("pengguna", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">2. Tanggal Pakai</label>
              <input
                type="date"
                required
                value={form.tanggalBerangkat}
                onChange={(e) => setField("tanggalBerangkat", e.target.value)}
                className={`${inputClass} px-3`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">3. Waktu Pakai (WIB)</label>
              <PickerJam value={form.jamBerangkat} onChange={(val) => setField("jamBerangkat", val)} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">4. Jenis Kendaraan</label>
            <div className="grid grid-cols-2 gap-2">
              {(["Mobil", "Motor"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setField("jenis", item)}
                  className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
                    form.jenis === item
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">5. Nama Kendaraan</label>
              <input
                type="text"
                required
                placeholder="Contoh: Toyota Innova Reborn / Honda Vario 160"
                value={form.namaKendaraan}
                onChange={(e) => setField("namaKendaraan", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">6. Plat Nomor</label>
              <input
                type="text"
                required
                placeholder="Contoh: B 1234 RFW"
                value={form.plat}
                onChange={(e) => setField("plat", e.target.value.toUpperCase())}
                className={`${inputClass} uppercase font-mono`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">7. Kondisi Bensin Awal</label>
            <input
              type="text"
              autoComplete="off"
              required
              placeholder="Ketik kondisi bensin, misal: Full, 8 bar, 2 bar"
              value={form.bensinBerangkat}
              onChange={(e) => setField("bensinBerangkat", e.target.value)}
              className={inputClass}
            />
            <div className="flex flex-wrap gap-1.5">
              {saranBensin.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setField("bensinBerangkat", level)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                    form.bensinBerangkat === level
                      ? "bg-blue-50 text-blue-700 border-blue-300"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">8. Tujuan Perjalanan</label>
            <textarea
              rows={2}
              required
              placeholder="Contoh: Antar berkas ke Kantor Pusat"
              value={form.tujuan}
              onChange={(e) => setField("tujuan", e.target.value)}
              className={inputClass}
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