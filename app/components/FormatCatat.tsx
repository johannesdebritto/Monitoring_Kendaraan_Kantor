"use client";

import { useState } from "react";
import { LogPerjalanan } from "../types";
import FormCatatInput, { FormCatatState } from "./FormCatatInput";

interface FormCatatProps {
  onClose: () => void;
  onSimpan: (data: Omit<LogPerjalanan, "id">) => void;
}

const SARAN_BENSIN = ["Full", "8 bar", "2 bar"];

export default function FormCatat({ onClose, onSimpan }: FormCatatProps) {
  const [form, setForm] = useState<FormCatatState>(() => ({
    pengguna: "",
    tanggalBerangkat: new Date().toISOString().split("T")[0],
    jamBerangkat: new Date().toTimeString().slice(0, 5),
    jenis: "Mobil",
    namaKendaraan: "",
    plat: "",
    bensinBerangkat: "",
    tujuan: "",
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.pengguna.trim() ||
      !form.namaKendaraan.trim() ||
      !form.plat.trim() ||
      !form.bensinBerangkat.trim() ||
      !form.tujuan.trim()
    ) {
      return;
    }

    onSimpan({
      kendaraanId: "",
      pengguna: form.pengguna.trim(),
      tanggalBerangkat: form.tanggalBerangkat,
      jamBerangkat: form.jamBerangkat,
      jenis: form.jenis,
      namaKendaraan: form.namaKendaraan.trim(),
      plat: form.plat.trim().toUpperCase(),
      bensinBerangkat: form.bensinBerangkat.trim(),
      tujuan: form.tujuan.trim(),
    });
  };

  return (
    <FormCatatInput
      form={form}
      setForm={setForm}
      saranBensin={SARAN_BENSIN}
      onSubmit={handleSubmit}
      onClose={onClose}
    />
  );
}