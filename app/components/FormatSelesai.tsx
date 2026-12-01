"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import FormCatatSelesai, { FormSelesaiState } from "./FormCatatSelesai";

interface FormSelesaiProps {
  log: LogPerjalanan;
  onClose: () => void;
  onSimpanSelesai: (
    logId: string,
    dataSelesai: FormSelesaiState
  ) => void;
}

const formatTanggal = (tgl?: string) => {
  if (!tgl) return "-";
  const p = tgl.split("-");
  return p.length === 3 && p[0].length === 4
    ? `${p[2]}-${p[1]}-${p[0].slice(-2)}`
    : tgl;
};

const formatJam = (jam?: string) =>
  !jam ? "-" : /wib|wita|wit/i.test(jam) ? jam : `${jam} WIB`;

export default function FormSelesai({
  log,
  onClose,
  onSimpanSelesai,
}: FormSelesaiProps) {
  const [form, setForm] = useState<FormSelesaiState>(() => ({
    tanggalSelesai: new Date().toISOString().split("T")[0],
    jamSelesai: new Date().toTimeString().slice(0, 5),
    bensinSelesai: log.bensinBerangkat || "",
  }));

  const handleChange = <K extends keyof FormSelesaiState>(
    key: K,
    val: FormSelesaiState[K]
  ) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.bensinSelesai.trim()) return;
    onSimpanSelesai(log.id, {
      ...form,
      bensinSelesai: form.bensinSelesai.trim(),
    });
  };

  return (
    <FormCatatSelesai
      log={log}
      form={form}
      infoBerangkat={{
        tanggal: formatTanggal(log.tanggalBerangkat),
        jam: formatJam(log.jamBerangkat),
      }}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onClose={onClose}
    />
  );
}