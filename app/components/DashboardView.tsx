"use client";

import { useState } from "react";
import { LogPerjalanan } from "@/app/types";
import DashboardHeader from "./DashboardHeader";
import PerjalananCard from "./PerjalananCard";

interface DashboardViewProps {
  logList?: LogPerjalanan[];
  onSelesaikan: (log: LogPerjalanan) => void;
}

export default function DashboardView({
  logList = [],
  onSelesaikan,
}: DashboardViewProps) {
  const [jenis, setJenis] = useState<"Semua" | "Mobil" | "Motor">("Semua");

  const logSedangTerpakai = logList.filter((l) => !l.jamSelesai);
  const listTampil = logSedangTerpakai.filter(
    (log) => jenis === "Semua" || log.jenis === jenis
  );

  return (
    <div className="flex flex-col pb-24">
      <DashboardHeader
        totalAktif={logSedangTerpakai.length}
        jumlahTampil={listTampil.length}
        jenis={jenis}
        onChangeJenis={setJenis}
      />

      <div className="p-4 space-y-3">
        {listTampil.length === 0 ? (
          <div className="bg-white border border-slate-300 rounded-2xl p-8 text-center text-sm font-semibold text-black">
            Tidak ada kendaraan {jenis !== "Semua" ? jenis.toLowerCase() : ""} yang sedang terpakai.
          </div>
        ) : (
          listTampil.map((log) => (
            <PerjalananCard
              key={log.id}
              log={log}
              onSelesaikan={onSelesaikan}
            />
          ))
        )}
      </div>
    </div>
  );
}