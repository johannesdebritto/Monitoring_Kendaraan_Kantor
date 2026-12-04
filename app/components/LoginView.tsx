"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginView() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg("Email atau password salah. Silakan periksa kembali.");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-8 text-black">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-7 text-center text-white">
          <img
            src="/icon.png"
            alt="Logo Monitoring Armada Sugar TTS"
            className="mx-auto mb-3 h-14 w-14 rounded-2xl object-cover bg-white/15 p-1 border border-white/25"
          />
          <p className="text-[11px] font-bold uppercase tracking-widest text-blue-200">
            Selamat Datang di
          </p>
          <h1 className="text-lg font-extrabold leading-snug mt-0.5">
            Monitoring Armada Sugar TTS
          </h1>
          <p className="text-xs text-blue-100 mt-1.5">
            Sistem Pencatatan & Pemantauan Kendaraan
          </p>
        </div>

        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs font-bold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Email Akun
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@sugartts.com"
                className="w-full px-3.5 py-2.5 text-sm font-medium text-black bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-3.5 pr-16 py-2.5 text-sm font-medium text-black bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute inset-y-0 right-2.5 my-auto h-fit px-2 py-1 text-[11px] font-bold text-slate-600 hover:text-blue-700 rounded-md"
                >
                  {showPass ? "Sembunyi" : "Lihat"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-1 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-700/25 transition disabled:opacity-50"
            >
              {loading ? "Memproses..." : "Masuk ke Aplikasi"}
            </button>
          </form>

          <p className="text-center text-[11px] font-medium text-slate-500 mt-5">
            Gunakan akun staf atau atasan yang terdaftar
          </p>
        </div>
      </div>
    </div>
  );
}