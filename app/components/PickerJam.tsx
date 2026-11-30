"use client";

interface PickerJamProps {
  value: string;
  onChange: (val: string) => void;
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function PickerJam({ value, onChange }: PickerJamProps) {
  const [rawJam, rawMenit] = (value || "08:00").split(":");
  const jamNum = Number.isNaN(Number(rawJam)) ? 8 : Math.min(23, Math.max(0, Number(rawJam)));
  const menitNum = Number.isNaN(Number(rawMenit))
    ? 0
    : Math.min(59, Math.max(0, Number(rawMenit)));

  const geserJam = (delta: number) => {
    const nextJam = (jamNum + delta + 24) % 24;
    onChange(`${pad2(nextJam)}:${pad2(menitNum)}`);
  };

  const geserMenit = (delta: number) => {
    const nextMenit = (menitNum + delta + 60) % 60;
    onChange(`${pad2(jamNum)}:${pad2(nextMenit)}`);
  };

  return (
    <div className="grid grid-cols-2 gap-1.5">
      {/* Kontrol Jam (00 - 23) */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-2 py-1">
        <span className="text-sm font-bold text-slate-900 tabular-nums pl-1">
          {pad2(jamNum)}
        </span>
        <div className="flex flex-col leading-none">
          <button
            type="button"
            aria-label="Tambah jam"
            onClick={() => geserJam(1)}
            className="px-1 py-0.5 text-[10px] text-slate-600 hover:text-blue-600 active:scale-95"
          >
            ▲
          </button>
          <button
            type="button"
            aria-label="Kurangi jam"
            onClick={() => geserJam(-1)}
            className="px-1 py-0.5 text-[10px] text-slate-600 hover:text-blue-600 active:scale-95"
          >
            ▼
          </button>
        </div>
      </div>

      {/* Kontrol Menit (00 - 59) */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-2 py-1">
        <span className="text-sm font-bold text-slate-900 tabular-nums pl-1">
          :{pad2(menitNum)}
        </span>
        <div className="flex flex-col leading-none">
          <button
            type="button"
            aria-label="Tambah menit"
            onClick={() => geserMenit(1)}
            className="px-1 py-0.5 text-[10px] text-slate-600 hover:text-blue-600 active:scale-95"
          >
            ▲
          </button>
          <button
            type="button"
            aria-label="Kurangi menit"
            onClick={() => geserMenit(-1)}
            className="px-1 py-0.5 text-[10px] text-slate-600 hover:text-blue-600 active:scale-95"
          >
            ▼
          </button>
        </div>
      </div>
    </div>
  );
}