"use client";

import { Kendaraan } from "../types";

interface CatatPilihUnitProps {
  jenis: "Mobil" | "Motor";
  kendaraanId: string;
  unitList: Kendaraan[];
  onChangeJenis: (jenis: "Mobil" | "Motor") => void;
  onChangeKendaraan: (id: string) => void;
}

const JENIS_LIST = ["Mobil", "Motor"] as const;

export default function CatatPilihUnit({
  jenis,
  kendaraanId,
  unitList,
  onChangeJenis,
  onChangeKendaraan,
}: CatatPilihUnitProps) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
        4. Jenis Kendaraan
      </label>

      <div className="grid grid-cols-2 gap-2 mb-2.5">
        {JENIS_LIST.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onChangeJenis(item)}
            className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
              jenis === item
                ? "bg-blue-50 border-blue-600 text-blue-700"
                : "bg-white border-slate-200 text-slate-500"
            }`}
          >
            {item === "Mobil" ? "🚗 Mobil" : "🏍️ Motor"}
          </button>
        ))}
      </div>

      {unitList.length === 0 ? (
        <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-xl">
          Semua unit {jenis.toLowerCase()} sedang terpakai saat ini.
        </p>
      ) : (
        <select
          required
          value={kendaraanId}
          onChange={(e) => onChangeKendaraan(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {unitList.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nama} ({u.plat})
            </option>
          ))}
        </select>
      )}
    </div>
  );
}