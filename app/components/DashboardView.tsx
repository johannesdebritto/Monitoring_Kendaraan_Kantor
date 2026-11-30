"use client";

import { useState } from "react";
import { Kendaraan, LogPerjalanan } from "@/app/types";
import DashboardHeader from "./DashboardHeader";
import UnitCard from "./UnitCard";

interface DashboardViewProps {
  kendaraanList?: Kendaraan[];
  logList?: LogPerjalanan[];
  onSelesaikan: (log: LogPerjalanan) => void;
}

export default function DashboardView({
  kendaraanList = [],
  logList = [],
  onSelesaikan,
}: DashboardViewProps) {
  const [tab, setTab] = useState<"Terpakai" | "Tersedia">("Terpakai");
  const [jenis, setJenis] = useState<"Semua" | "Mobil" | "Motor">("Semua");

  const getLogAktif = (id: string) =>
    logList.find((l) => l.kendaraanId === id && !l.jamSelesai);

  const getLogTerakhir = (id: string) =>
    logList.find((l) => l.kendaraanId === id && Boolean(l.jamSelesai));

  const totalTerpakai = kendaraanList.filter((k) => Boolean(getLogAktif(k.id))).length;
  const totalTersedia = kendaraanList.length - totalTerpakai;

  const listTampil = kendaraanList.filter((k) => {
    const cocokJenis = jenis === "Semua" || k.jenis === jenis;
    const sedangDipakai = Boolean(getLogAktif(k.id));
    return cocokJenis && (tab === "Terpakai" ? sedangDipakai : !sedangDipakai);
  });

  return (
    <div className="flex flex-col pb-24">
      <DashboardHeader
        totalUnit={kendaraanList.length}
        totalTerpakai={totalTerpakai}
        totalTersedia={totalTersedia}
        tab={tab}
        jenis={jenis}
        onChangeTab={setTab}
        onChangeJenis={setJenis}
      />

      <div className="p-4 space-y-3">
        {listTampil.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
            Tidak ada unit {jenis !== "Semua" ? jenis.toLowerCase() : ""} yang{" "}
            {tab.toLowerCase()}.
          </div>
        ) : (
          listTampil.map((unit) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              status={tab}
              logAktif={getLogAktif(unit.id)}
              logTerakhir={getLogTerakhir(unit.id)}
              onSelesaikan={onSelesaikan}
            />
          ))
        )}
      </div>
    </div>
  );
}