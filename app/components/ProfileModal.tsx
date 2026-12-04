"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { UserRole } from "../hooks/useAuth";

interface ProfileModalProps {
  email: string;
  role: UserRole;
  onClose: () => void;
}

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function ProfileModal({ email, role, onClose }: ProfileModalProps) {
  const [passwordBaru, setPasswordBaru] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState<{ tipe: "sukses" | "error"; teks: string } | null>(null);

  const inisial = (email[0] || "U").toUpperCase();

  const handleSimpan = async (e: React.FormEvent) => {
    e.preventDefault();
    setPesan(null);

    if (passwordBaru.length < 6) {
      return setPesan({ tipe: "error", teks: "Password baru minimal 6 karakter." });
    }
    if (passwordBaru !== konfirmasi) {
      return setPesan({ tipe: "error", teks: "Konfirmasi password tidak cocok." });
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: passwordBaru });
    setLoading(false);

    if (error) {
      return setPesan({ tipe: "error", teks: error.message || "Gagal memperbarui password." });
    }

    setPesan({ tipe: "sukses", teks: "Password berhasil diperbarui!" });
    setPasswordBaru("");
    setKonfirmasi("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 text-black">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
        {/* Header Kartu Profil */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-base font-extrabold shrink-0">
              {inisial}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-blue-200">Profil Pengguna</p>
              <p className="text-sm font-extrabold truncate">{email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/20 text-white">
                {role}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold transition shrink-0"
          >
            Tutup
          </button>
        </div>

        {/* Form Ganti Password */}
        <form onSubmit={handleSimpan} className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Ganti Password</h3>
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              className="flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
            >
              <EyeIcon open={showPass} />
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password Baru</label>
            <input
              type={showPass ? "text" : "password"}
              required
              value={passwordBaru}
              onChange={(e) => setPasswordBaru(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-3.5 py-2.5 text-sm font-medium bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ulangi Password Baru
            </label>
            <input
              type={showPass ? "text" : "password"}
              required
              value={konfirmasi}
              onChange={(e) => setKonfirmasi(e.target.value)}
              placeholder="Ketik ulang password baru"
              className="w-full px-3.5 py-2.5 text-sm font-medium bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {pesan && (
            <div
              className={`p-3 rounded-xl text-xs font-bold border ${
                pesan.tipe === "sukses"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                  : "bg-rose-50 text-rose-700 border-rose-300"
              }`}
            >
              {pesan.teks}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white text-xs font-bold shadow-md shadow-blue-700/20 transition disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan Password Baru"}
          </button>
        </form>
      </div>
    </div>
  );
}